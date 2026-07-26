package main

import (
	"time"

	"github.com/denden-dr/OpenBench/config"
	"github.com/denden-dr/OpenBench/internal/auth"
	"github.com/denden-dr/OpenBench/internal/dashboard"
	"github.com/denden-dr/OpenBench/internal/health"
	"github.com/denden-dr/OpenBench/internal/inventory"
	"github.com/denden-dr/OpenBench/internal/pos"
	"github.com/denden-dr/OpenBench/internal/ticket"
	"github.com/denden-dr/OpenBench/internal/utils"
	"github.com/denden-dr/OpenBench/internal/warranty"
	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/limiter"
)

func registerRoutes(
	app *fiber.App,
	cfg *config.Config,
	healthMod health.Module,
	authMod auth.Module,
	warrantyMod warranty.Module,
	ticketMod ticket.Module,
	inventoryMod inventory.Module,
	posMod pos.Module,
	dashboardMod dashboard.Module,
) {
	// Global Public Health & Kubernetes Probe Routes
	app.Get("/health", healthMod.Handler.HealthCheckPublic)
	app.Get("/healthz", healthMod.Handler.LivenessCheck)
	app.Get("/readyz", healthMod.Handler.ReadinessCheck)

	maxAuthRequests := 5
	maxGlobalRequests := 100
	if cfg.App.Env == "testing" {
		maxAuthRequests = 1000
		maxGlobalRequests = 5000
	}

	authLimiter := limiter.New(limiter.Config{
		Max:        maxAuthRequests,
		Expiration: 1 * time.Minute,
		KeyGenerator: func(c fiber.Ctx) string {
			return c.IP()
		},
		LimitReached: func(c fiber.Ctx) error {
			return utils.SendProblem(c, fiber.StatusTooManyRequests, "/errors/too-many-requests", "Too Many Requests", "Terlalu banyak percobaan masuk. Silakan coba lagi dalam 1 menit.")
		},
	})

	globalLimiter := limiter.New(limiter.Config{
		Max:        maxGlobalRequests,
		Expiration: 1 * time.Minute,
		KeyGenerator: func(c fiber.Ctx) string {
			return c.IP()
		},
		LimitReached: func(c fiber.Ctx) error {
			return utils.SendProblem(c, fiber.StatusTooManyRequests, "/errors/too-many-requests", "Too Many Requests", "Batas kuota permintaan API terlampaui. Silakan coba lagi nanti.")
		},
	})

	// Base API Group with Global Rate Limiting
	apiGroup := app.Group("/api/v1", globalLimiter)

	// Auth Public & Protected Routes
	authGroup := apiGroup.Group("/auth")
	authGroup.Post("/login", authLimiter, authMod.Handler.Login)
	authGroup.Post("/refresh", authLimiter, authMod.Handler.Refresh)
	authGroup.Post("/logout", authMod.Handler.Logout)
	authGroup.Get("/me", auth.RequireAuth(cfg, authMod.QueryRepo, authMod.BlacklistCache), authMod.Handler.Me)

	// Protected Admin Routes
	adminGroup := apiGroup.Group("/admin", auth.RequireAuth(cfg, authMod.QueryRepo, authMod.BlacklistCache), auth.RequireRole("ADMIN"))
	adminGroup.Get("/health/detail", healthMod.Handler.HealthCheckDetail)
	adminGroup.Get("/profile", authMod.Handler.Profile)

	// Ticket Routes
	ticketGroup := adminGroup.Group("/services")
	ticketGroup.Post("/", ticketMod.Handler.CreateTicket)
	ticketGroup.Get("/", ticketMod.Handler.GetTicketSummaries)
	ticketGroup.Add([]string{"QUERY"}, "/search", ticketMod.Handler.SearchTicketSummaries)
	ticketGroup.Get("/:ticket_id", ticketMod.Handler.GetTicketByID)
	ticketGroup.Patch("/:ticket_id/status", ticketMod.Handler.UpdateTicketStatus)
	ticketGroup.Put("/:ticket_id", ticketMod.Handler.UpdateTicketDetails)
	ticketGroup.Put("/:ticket_id/emergency", ticketMod.Handler.EmergencyUpdateTicket)

	// Warranty Routes
	warrGroup := adminGroup.Group("/warranties")
	warrGroup.Get("/by-ticket/:ticket_id", warrantyMod.Handler.GetWarrantyByTicketID)
	warrGroup.Get("/by-ticket-number/:ticket_number", warrantyMod.Handler.GetWarrantyByTicketNumber)
	warrGroup.Patch("/:warranty_id/status", warrantyMod.Handler.UpdateWarrantyStatus)

	// Claim Routes
	claimGroup := adminGroup.Group("/claims")
	claimGroup.Post("/", warrantyMod.Handler.CreateClaim)
	claimGroup.Get("/", warrantyMod.Handler.GetClaims)
	claimGroup.Get("/:claim_id", warrantyMod.Handler.GetClaimByID)
	claimGroup.Put("/:claim_id", warrantyMod.Handler.UpdateClaim)
	claimGroup.Post("/:claim_id/evaluate", warrantyMod.Handler.EvaluateClaim)

	// Inventory Routes
	invGroup := adminGroup.Group("/products")
	invGroup.Post("/", inventoryMod.Handler.CreateProduct)
	invGroup.Get("/", inventoryMod.Handler.GetProducts)
	invGroup.Get("/:id", inventoryMod.Handler.GetProductByID)
	invGroup.Put("/:id", inventoryMod.Handler.UpdateProduct)
	invGroup.Patch("/:id/stock", inventoryMod.Handler.AdjustStock)
	invGroup.Delete("/:id", inventoryMod.Handler.DeleteProduct)

	// POS Routes
	posGroup := adminGroup.Group("/pos")
	posGroup.Post("/checkout", posMod.Handler.Checkout)
	posGroup.Get("/transactions", posMod.Handler.GetTransactions)
	posGroup.Get("/transactions/:id", posMod.Handler.GetTransactionByID)

	// Dashboard Routes
	dbGroup := adminGroup.Group("/dashboard")
	dbGroup.Get("/", dashboardMod.Handler.GetDashboard)
}
