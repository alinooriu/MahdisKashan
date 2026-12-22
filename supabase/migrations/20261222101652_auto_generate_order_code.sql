/*
# Auto-generate order codes (MK-1001, MK-1002, ...)

1. Modified Tables
- `carpet_orders`: `code` now auto-fills from `MK-` + a sequence starting at 1041, so order
  numbers are unique and never reset even after history is cleared.
2. Security
- No policy changes; grants stay the same (clients still never write `code` directly).
3. Notes
- Uses a dedicated sequence so concurrent orders never collide.
*/

CREATE SEQUENCE IF NOT EXISTS carpet_orders_code_seq START 1041;

ALTER TABLE carpet_orders
  ALTER COLUMN code SET DEFAULT 'MK-' || nextval('carpet_orders_code_seq')::text;

GRANT USAGE ON SEQUENCE carpet_orders_code_seq TO anon, authenticated;
