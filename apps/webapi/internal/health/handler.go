package health

import (
	"context"
	"log/slog"
	"time"

	"github.com/gofiber/fiber/v3"
	"github.com/jmoiron/sqlx"
)

// HealthHandler holds the database pool to perform health checks.
type HealthHandler struct {
	db *sqlx.DB
}

// NewHealthHandler initializes the HealthHandler.
func NewHealthHandler(db *sqlx.DB) *HealthHandler {
	return &HealthHandler{db: db}
}

// HealthCheckPublic verifies that the server is running without leaking database status.
func (h *HealthHandler) HealthCheckPublic(c fiber.Ctx) error {
	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status": "up",
	})
}

// LivenessCheck verifies that the application process is running (Kubernetes Liveness Probe).
func (h *HealthHandler) LivenessCheck(c fiber.Ctx) error {
	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status": "live",
	})
}

// ReadinessCheck verifies that the application and its dependencies (DB) are ready to receive traffic (Kubernetes Readiness Probe).
func (h *HealthHandler) ReadinessCheck(c fiber.Ctx) error {
	if h.db == nil {
		return c.Status(fiber.StatusServiceUnavailable).JSON(fiber.Map{
			"status":   "not_ready",
			"database": "down",
		})
	}

	ctx, cancel := context.WithTimeout(c.Context(), 2*time.Second)
	defer cancel()

	if err := h.db.PingContext(ctx); err != nil {
		slog.ErrorContext(ctx, "Readiness check failed: database ping error", slog.Any("error", err))
		return c.Status(fiber.StatusServiceUnavailable).JSON(fiber.Map{
			"status":   "not_ready",
			"database": "down",
		})
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":   "ready",
		"database": "up",
	})
}

// HealthCheckDetail verifies the server and database status in detail.
func (h *HealthHandler) HealthCheckDetail(c fiber.Ctx) error {
	ctx, cancel := context.WithTimeout(c.Context(), 2*time.Second)
	defer cancel()

	dbStatus := "up"
	if h.db == nil || h.db.PingContext(ctx) != nil {
		dbStatus = "down"
	}

	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":    "up",
		"database":  dbStatus,
		"timestamp": time.Now().Format(time.RFC3339),
	})
}
