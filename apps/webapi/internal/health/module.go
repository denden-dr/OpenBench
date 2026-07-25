package health

import (
	"github.com/jmoiron/sqlx"
)

// Module encapsulates the health check handler.
type Module struct {
	Handler *HealthHandler
}

// NewModule initializes the health check module with a new HealthHandler.
func NewModule(db *sqlx.DB) Module {
	return Module{
		Handler: NewHealthHandler(db),
	}
}
