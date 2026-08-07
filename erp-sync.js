-- SyncPulse Database Schema: Multi-Channel SKU Mapping
CREATE TABLE IF NOT EXISTS sku_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    merchant_id VARCHAR(255) NOT NULL,
    shopify_sku VARCHAR(255) NOT NULL,
    amazon_sku VARCHAR(255),
    erp_sku VARCHAR(255),
    quantity_on_hand INT DEFAULT 0,
    sync_status VARCHAR(50) DEFAULT 'ACTIVE',
    last_synced_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_merchant_shopify_sku ON sku_mappings(merchant_id, shopify_sku);
CREATE INDEX IF NOT EXISTS idx_amazon_sku ON sku_mappings(amazon_sku);
CREATE INDEX IF NOT EXISTS idx_erp_sku ON sku_mappings(erp_sku);
