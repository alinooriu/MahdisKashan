/*
# Create carpet_orders table (single-tenant, no auth)

1. New Tables
- `carpet_orders`
  - `id` (bigserial primary key)
  - `code` (text, not null) — human-facing order number like MK-1041, unique
  - `items` (jsonb, not null) — array of ordered items
  - `total` (bigint, not null) — order total in Toman
  - `item_count` (integer, not null) — total number of items
  - `payment_method` (text, not null) — installment | full | cod
  - `customer_name` (text, not null)
  - `phone` (text, not null)
  - `province` (text, not null)
  - `city` (text, not null)
  - `address` (text, not null)
  - `postal_code` (text, empty by default)
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `carpet_orders`.
- Grant SELECT + INSERT to `anon` + `authenticated` (frontend uses anon key, no sign-in).
- Policies: anyone may insert an order and read existing orders (shared showroom data, no sign-in in this app).
- Separate policies per verb, never FOR ALL.
3. Notes
- `code` is generated server-side from a sequence-based counter so order numbers never collide or reset.
*/

CREATE TABLE IF NOT EXISTS carpet_orders (
  id bigserial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  items jsonb NOT NULL,
  total bigint NOT NULL,
  item_count integer NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('installment', 'full', 'cod')),
  customer_name text NOT NULL,
  phone text NOT NULL,
  province text NOT NULL,
  city text NOT NULL,
  address text NOT NULL,
  postal_code text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE carpet_orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON carpet_orders TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_carpet_orders" ON carpet_orders;
CREATE POLICY "anon_select_carpet_orders" ON carpet_orders
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_carpet_orders" ON carpet_orders;
CREATE POLICY "anon_insert_carpet_orders" ON carpet_orders
FOR INSERT TO anon, authenticated WITH CHECK (true);
