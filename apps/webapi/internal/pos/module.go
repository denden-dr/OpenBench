package pos

import (
	"github.com/denden-dr/OpenBench/internal/database"
	"github.com/jmoiron/sqlx"
)

// Module encapsulates the external-facing handlers and services of the pos package.
type Module struct {
	Handler *Handler
	Service Service
}

// NewModule initializes the pos domain components from database and cross-domain dependencies.
func NewModule(
	db *sqlx.DB,
	invReader InventoryProductReader,
	invWriter InventoryStockWriter,
	txManager database.TxManager,
) Module {
	qr := NewQueryRepository(db)
	cr := NewCommandRepository(db)
	svc := NewService(qr, cr, invReader, invWriter, txManager)

	return Module{
		Handler: NewHandler(svc),
		Service: svc,
	}
}
