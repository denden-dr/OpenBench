package warranty

import (
	"github.com/denden-dr/OpenBench/internal/database"
	"github.com/jmoiron/sqlx"
)

// Module encapsulates the external-facing handlers, services, and generators of the warranty package.
type Module struct {
	Handler   *Handler
	Service   Service
	Generator Generator
}

// NewModule initializes the warranty domain components from database and cross-domain dependencies.
func NewModule(db *sqlx.DB, txManager database.TxManager, ticketCreator TicketCreator) Module {
	qr := NewQueryRepository(db)
	cr := NewCommandRepository(db)
	gen := NewGenerator(cr)
	svc := NewService(qr, cr, txManager, ticketCreator)

	return Module{
		Handler:   NewHandler(svc),
		Service:   svc,
		Generator: gen,
	}
}
