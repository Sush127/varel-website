-- VAREL initial commerce schema
-- Apply this migration in the Neon SQL Editor before enabling checkout.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT UNIQUE,
  price_paise INTEGER NOT NULL CHECK (price_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  available_for_sale BOOLEAN NOT NULL DEFAULT FALSE,
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_order_id TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'INR',
  subtotal_paise INTEGER NOT NULL CHECK (subtotal_paise >= 0),
  shipping_paise INTEGER NOT NULL DEFAULT 0 CHECK (shipping_paise >= 0),
  total_paise INTEGER NOT NULL CHECK (total_paise >= 0),
  payment_provider TEXT NOT NULL DEFAULT 'PHONEPE',
  payment_state TEXT NOT NULL DEFAULT 'PENDING'
    CHECK (payment_state IN ('PENDING','INITIATED','PAID','FAILED','CANCELLED','REFUNDED')),
  order_state TEXT NOT NULL DEFAULT 'AWAITING_PAYMENT'
    CHECK (order_state IN ('AWAITING_PAYMENT','CONFIRMED','PROCESSING','SHIPPED','DELIVERED','CANCELLED')),
  phonepe_transaction_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  unit_price_paise INTEGER NOT NULL CHECK (unit_price_paise >= 0),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  line_total_paise INTEGER NOT NULL CHECK (line_total_paise >= 0)
);

CREATE INDEX IF NOT EXISTS orders_created_at_idx ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS orders_payment_state_idx ON orders(payment_state);

-- Products remain unavailable until VAREL confirms final retail prices,
-- pack labels, stock, and legal declarations.

INSERT INTO products (id, name, price_paise, available_for_sale, stock_quantity) VALUES
  ('golden-raisins-200', 'Golden Raisins', 0, FALSE, 0),
  ('almonds-200', 'Whole Almonds', 0, FALSE, 0),
  ('classic-cashews-200', 'Classic Cashews', 0, FALSE, 0),
  ('pistachios-200', 'Pistachios', 0, FALSE, 0),
  ('walnuts-200', 'Walnut Kernels', 0, FALSE, 0),
  ('dates-250', 'Premium Dates', 0, FALSE, 0),
  ('pumpkin-seeds-200', 'Pumpkin Seeds', 0, FALSE, 0),
  ('gift-selection', 'The Thoughtful Gift Box', 0, FALSE, 0)
ON CONFLICT (id) DO NOTHING;
