CREATE INDEX IF NOT EXISTS idx_service_tickets_deleted_status_created 
    ON service_tickets (deleted_at, status, created_at DESC, id DESC);

CREATE INDEX IF NOT EXISTS idx_service_tickets_updated_at 
    ON service_tickets (updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_pos_transactions_created_total 
    ON pos_transactions (created_at, total_amount);

CREATE INDEX IF NOT EXISTS idx_pos_transaction_items_tx_prod 
    ON pos_transaction_items (transaction_id, product_id);
