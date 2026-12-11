-- Example Co, Project Atlas: operational schema (example input for Muster Catalogue Lite)
CREATE TABLE sales.customers (
  customer_id BIGSERIAL PRIMARY KEY,
  email       TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE sales.orders (
  order_id     BIGSERIAL PRIMARY KEY,
  customer_id  BIGINT NOT NULL REFERENCES sales.customers(customer_id),
  status       VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  total_amount NUMERIC(12,2) NOT NULL CHECK (total_amount >= 0)
);
CREATE TABLE sales.invoices (
  invoice_id BIGSERIAL PRIMARY KEY,
  order_id   BIGINT NOT NULL REFERENCES sales.orders(order_id),
  issued_on  DATE NOT NULL
);
