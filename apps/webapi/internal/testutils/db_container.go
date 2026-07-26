package testutils

import (
	"context"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"time"

	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/database"
	"github.com/golang-migrate/migrate/v4"
	"github.com/golang-migrate/migrate/v4/database/postgres"
	_ "github.com/golang-migrate/migrate/v4/source/file"
	"github.com/jmoiron/sqlx"
	"github.com/testcontainers/testcontainers-go"
	testcontainerpostgres "github.com/testcontainers/testcontainers-go/modules/postgres"
	"github.com/testcontainers/testcontainers-go/wait"
)

var (
	sharedDB       *sqlx.DB
	sharedTeardown func()
	sharedErr      error
	once           sync.Once
	containerHost  string
	containerPort  string
)

// SetupTestDatabase spins up a PostgreSQL container (or connects to an existing TEST_DB_URL),
// creates a package-specific isolated database, runs migrations, and returns a sqlx.DB connection pool.
func SetupTestDatabase(ctx context.Context) (*sqlx.DB, func(), error) {
	// Determine package name of the caller to create isolated database
	_, filename, _, _ := runtime.Caller(1)
	pkgName := filepath.Base(filepath.Dir(filename))
	pkgName = sanitizeDBName(pkgName)
	dbName := fmt.Sprintf("testdb_%s", pkgName)

	// 1. Check for local/external DB override via TEST_DB_URL env var.
	// e.g., TEST_DB_URL=postgres://postgres:postgres@localhost:5433/openbench_test?sslmode=disable
	if dbURL := os.Getenv("TEST_DB_URL"); dbURL != "" {
		db, err := sqlx.Connect("pgx", dbURL)
		if err == nil {
			if err := runMigrations(db); err != nil {
				db.Close()
				return nil, nil, fmt.Errorf("failed to run migrations on TEST_DB_URL: %w", err)
			}
			if err := TruncateAllTables(db); err != nil {
				db.Close()
				return nil, nil, fmt.Errorf("failed to truncate tables: %w", err)
			}
			softTeardown := func() {
				_ = TruncateAllTables(db)
				db.Close()
			}
			return db, softTeardown, nil
		}
		fmt.Printf("Warning: failed to connect to TEST_DB_URL (%v), falling back to Testcontainers...\n", err)
	}

	// 2. Singleton initialization of the Testcontainers postgres instance.
	once.Do(func() {
		sharedDB, sharedTeardown, sharedErr = startDatabaseContainer(context.Background())
	})

	if sharedErr != nil {
		return nil, nil, sharedErr
	}

	// 3. Create package-specific database if not exists
	if err := createDatabaseIfNotExists(sharedDB, dbName); err != nil {
		return nil, nil, fmt.Errorf("failed to create database %s: %w", dbName, err)
	}

	// 4. Connect to the package-specific database
	pkgDBCfg := config.DBConfig{
		Host:            containerHost,
		Port:            containerPort,
		User:            "postgres",
		Password:        "postgres",
		Name:            dbName,
		SSLMode:         "disable",
		MaxConns:        15,
		MinConns:        5,
		MaxRetries:      5,
		RetryBaseDelay:  100 * time.Millisecond,
		RetryMaxDelay:   1 * time.Second,
		MaxConnLifetime: time.Hour,
		MaxConnIdleTime: 30 * time.Minute,
	}

	pkgDB, err := database.NewPostgresDB(pkgDBCfg)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to connect to package database %s: %w", dbName, err)
	}

	// 5. Run migrations on the isolated package database
	if err := runMigrations(pkgDB); err != nil {
		pkgDB.Close()
		return nil, nil, fmt.Errorf("failed to run migrations on package database %s: %w", dbName, err)
	}

	// 6. Truncate all tables to guarantee a clean slate
	if err := TruncateAllTables(pkgDB); err != nil {
		pkgDB.Close()
		return nil, nil, fmt.Errorf("failed to truncate tables: %w", err)
	}

	// softTeardown cleans tables at the end of the test suite and closes the package DB connection.
	softTeardown := func() {
		_ = TruncateAllTables(pkgDB)
		pkgDB.Close()
	}

	return pkgDB, softTeardown, nil
}

func startDatabaseContainer(ctx context.Context) (*sqlx.DB, func(), error) {
	dbName := "testdb"
	dbUser := "postgres"
	dbPassword := "postgres"

	// Spin up the Postgres container with Reuse enabled.
	postgresContainer, err := testcontainerpostgres.Run(ctx,
		"docker.io/library/postgres:16-alpine",
		testcontainerpostgres.WithDatabase(dbName),
		testcontainerpostgres.WithUsername(dbUser),
		testcontainerpostgres.WithPassword(dbPassword),
		testcontainers.WithWaitStrategy(
			wait.ForLog("database system is ready to accept connections").
				WithOccurrence(2).
				WithStartupTimeout(30*time.Second),
		),
		testcontainers.CustomizeRequest(testcontainers.GenericContainerRequest{
			Reuse: true,
			ContainerRequest: testcontainers.ContainerRequest{
				Name: "openbench-test-postgres",
			},
		}),
	)
	if err != nil {
		return nil, nil, fmt.Errorf("failed to start postgres container: %w", err)
	}

	host, err := postgresContainer.Host(ctx)
	if err != nil {
		postgresContainer.Terminate(ctx)
		return nil, nil, fmt.Errorf("failed to get container host: %w", err)
	}

	port, err := postgresContainer.MappedPort(ctx, "5432")
	if err != nil {
		postgresContainer.Terminate(ctx)
		return nil, nil, fmt.Errorf("failed to get container port: %w", err)
	}

	containerHost = host
	containerPort = port.Port()

	dbCfg := config.DBConfig{
		Host:            containerHost,
		Port:            containerPort,
		User:            dbUser,
		Password:        dbPassword,
		Name:            dbName,
		SSLMode:         "disable",
		MaxConns:        15,
		MinConns:        5,
		MaxRetries:      5,
		RetryBaseDelay:  100 * time.Millisecond,
		RetryMaxDelay:   1 * time.Second,
		MaxConnLifetime: time.Hour,
		MaxConnIdleTime: 30 * time.Minute,
	}

	db, err := database.NewPostgresDB(dbCfg)
	if err != nil {
		postgresContainer.Terminate(ctx)
		return nil, nil, fmt.Errorf("failed to connect to test database: %w", err)
	}

	teardown := func() {
		db.Close()
		postgresContainer.Terminate(context.Background())
	}

	return db, teardown, nil
}

func createDatabaseIfNotExists(db *sqlx.DB, dbName string) error {
	var exists bool
	err := db.Get(&exists, "SELECT EXISTS(SELECT 1 FROM pg_database WHERE datname = $1)", dbName)
	if err != nil {
		return err
	}
	if !exists {
		// CREATE DATABASE cannot be executed in transaction or prepared statement,
		// so we run it directly on the DB.
		_, err = db.Exec(fmt.Sprintf("CREATE DATABASE %s", dbName))
		if err != nil {
			return err
		}
	}
	return nil
}

func runMigrations(db *sqlx.DB) error {
	_, filename, _, _ := runtime.Caller(0)
	testutilsDir := filepath.Dir(filename)
	migrationsDir := filepath.Join(testutilsDir, "..", "..", "migrations")

	driver, err := postgres.WithInstance(db.DB, &postgres.Config{})
	if err != nil {
		return fmt.Errorf("failed to create migration driver: %w", err)
	}

	m, err := migrate.NewWithDatabaseInstance(
		fmt.Sprintf("file://%s", migrationsDir),
		"postgres", driver)
	if err != nil {
		return fmt.Errorf("failed to create migrate instance: %w", err)
	}

	if err := m.Up(); err != nil && !errors.Is(err, migrate.ErrNoChange) {
		return fmt.Errorf("failed to run migrations: %w", err)
	}
	return nil
}

func sanitizeDBName(name string) string {
	// Replaces hyphens, dots and spaces with underscores
	r := strings.NewReplacer("-", "_", ".", "_", " ", "_")
	return r.Replace(strings.ToLower(name))
}

// CleanTable clears all data from a table (retained for backward compatibility).
func CleanTable(db *sqlx.DB, tableName string) error {
	_, err := db.Exec(fmt.Sprintf("TRUNCATE TABLE %s RESTART IDENTITY CASCADE", tableName))
	return err
}

// TruncateAllTables clears all tables in the database in a single query for fast resets.
func TruncateAllTables(db *sqlx.DB) error {
	query := `TRUNCATE TABLE 
		token_blacklists, 
		pos_transaction_items, 
		pos_transactions, 
		claims, 
		warranties, 
		service_tickets, 
		products, 
		users 
		RESTART IDENTITY CASCADE`
	_, err := db.Exec(query)
	if err != nil {
		return fmt.Errorf("failed to truncate all tables: %w", err)
	}
	return nil
}
