package main

import (
	"context"
	"log/slog"
	"os"
	"os/signal"
	"syscall"

	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/auth"
	"github.com/denden-dr/OpenBench/internal/dashboard"
	"github.com/denden-dr/OpenBench/internal/database"
	"github.com/denden-dr/OpenBench/internal/health"
	"github.com/denden-dr/OpenBench/internal/inventory"
	"github.com/denden-dr/OpenBench/internal/logger"
	"github.com/denden-dr/OpenBench/internal/pos"
	"github.com/denden-dr/OpenBench/internal/ticket"
	"github.com/denden-dr/OpenBench/internal/warranty"
)

func main() {
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	cfg, err := config.Load()
	if err != nil {
		slog.Error("failed to load configuration", "error", err)
		os.Exit(1)
	}

	logger.InitLogger(cfg.App.Env)

	slog.Info("Application starting",
		slog.String("app_name", cfg.App.AppName),
		slog.String("env", cfg.App.Env),
		slog.String("port", cfg.App.Port),
		slog.String("allowed_origins", cfg.App.AllowedOrigins),
		slog.String("db_host", cfg.DB.Host),
		slog.String("db_name", cfg.DB.Name),
	)

	db, err := database.NewPostgresDB(cfg.DB)
	if err != nil {
		slog.Error("failed to connect to database", "error", err)
		os.Exit(1)
	}

	slog.Info("Database connection pool established",
		slog.Int("max_open_conns", int(cfg.DB.MaxConns)),
		slog.Int("max_idle_conns", int(cfg.DB.MinConns)),
		slog.Duration("max_conn_lifetime", cfg.DB.MaxConnLifetime),
		slog.Duration("max_conn_idle_time", cfg.DB.MaxConnIdleTime),
	)

	txManager := database.NewTxManager(db)

	// Wire Domain Modules
	healthMod := health.NewModule(db)

	authMod, stopAuth := auth.NewModule(db, cfg)

	inventoryMod := inventory.NewModule(db)

	ticketCreator := ticket.NewCreator(ticket.NewQueryRepository(db), ticket.NewCommandRepository(db))
	warrantyMod := warranty.NewModule(db, txManager, ticketCreator)
	ticketMod := ticket.NewModule(db, txManager, warrantyMod.Generator, cfg.App.EncryptionKey)

	posMod := pos.NewModule(db, inventoryMod.QueryRepo, inventoryMod.CommandRepo, txManager)
	dashboardMod := dashboard.NewModule(db)

	app := newFiberApp(cfg)

	registerRoutes(app, cfg, healthMod, authMod, warrantyMod, ticketMod, inventoryMod, posMod, dashboardMod)

	// Start server and block until shutdown signal
	if err := listenAndServe(ctx, app, cfg.App.Port); err != nil {
		slog.Error("server runtime error", "error", err)
	}

	// Sequential deterministic cleanup post HTTP server shutdown
	slog.Info("Executing background cleanup tasks...")
	stopAuth()

	slog.Info("Closing database connection pool...")
	if err := db.Close(); err != nil {
		slog.Error("error closing database connection pool", "error", err)
	}

	slog.Info("Application shutdown sequence completed cleanly")
}

