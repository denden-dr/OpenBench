package ticket

import (
	"github.com/denden-dr/OpenBench/internal/database"
	"github.com/denden-dr/OpenBench/internal/events"
	"github.com/jmoiron/sqlx"
)

// Module encapsulates the external-facing handlers, services, and creators of the ticket package.
type Module struct {
	Handler *Handler
	Service Service
	Creator Creator
}

// NewModule initializes the ticket domain components from database and cross-domain dependencies.
func NewModule(
	db *sqlx.DB,
	txManager database.TxManager,
	warrantyGen WarrantyGenerator,
	eventBus events.EventBus,
	encryptionKey string,
) Module {
	qr := NewQueryRepository(db)
	cr := NewCommandRepository(db)
	creator := NewCreator(qr, cr)
	svc := NewService(qr, cr, txManager, warrantyGen, eventBus, encryptionKey)

	return Module{
		Handler: NewHandler(svc),
		Service: svc,
		Creator: creator,
	}
}
