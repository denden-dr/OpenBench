package main

import (
	"context"
	"errors"
	"log/slog"
	"net/http"
	"strings"
	"time"

	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/logger"
	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/compress"
	"github.com/gofiber/fiber/v3/middleware/cors"
	"github.com/gofiber/fiber/v3/middleware/helmet"
	"github.com/gofiber/fiber/v3/middleware/recover"
	"github.com/goccy/go-json"
)

func newFiberApp(cfg *config.Config) *fiber.App {
	app := fiber.New(fiber.Config{
		AppName:      cfg.App.AppName,
		ErrorHandler: globalErrorHandler,
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  120 * time.Second,
		BodyLimit:    4 * 1024 * 1024, // 4MB payload limit
		ServerHeader: "",
		ProxyHeader:  fiber.HeaderXForwardedFor,
		JSONEncoder:  json.Marshal,
		JSONDecoder:  json.Unmarshal,
	})

	app.Use(recover.New())
	app.Use(compress.New())
	app.Use(helmet.New())
	app.Use(logger.NewMiddleware())

	rawOrigins := strings.Split(cfg.App.AllowedOrigins, ",")
	allowedOrigins := make([]string, 0, len(rawOrigins))
	for _, origin := range rawOrigins {
		if trimmed := strings.TrimSpace(origin); trimmed != "" {
			allowedOrigins = append(allowedOrigins, trimmed)
		}
	}

	app.Use(cors.New(cors.Config{
		AllowOrigins:     allowedOrigins,
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization", "X-Request-ID"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"},
		AllowCredentials: true,
	}))

	return app
}

func listenAndServe(ctx context.Context, app *fiber.App, port string) error {
	shutdownDone := make(chan error, 1)

	go func() {
		<-ctx.Done()
		slog.Info("Shutting down API server gracefully...")
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()

		shutdownDone <- app.ShutdownWithContext(shutdownCtx)
	}()

	slog.Info("Starting API server", "port", port)
	err := app.Listen(":" + port)
	if err != nil && !errors.Is(err, http.ErrServerClosed) {
		slog.Error("server exited with error", "error", err)
	}

	shutdownErr := <-shutdownDone
	if shutdownErr != nil {
		slog.Error("error during server shutdown", "error", shutdownErr)
		return shutdownErr
	}

	slog.Info("Server stopped gracefully")
	return nil
}

