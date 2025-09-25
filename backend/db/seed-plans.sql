-- Seed subscription plans

INSERT INTO plans (id, name, price_id, price_usd, currency, interval, features, created_at, updated_at)
VALUES
  (gen_random_uuid(), 'Free', NULL, 0, 'usd', 'month', ARRAY['Basic access'], now(), now()),
  (gen_random_uuid(), 'Pro', 'price_1S5Qx5G6k6AX4x9MscHKkDzs', 4999, 'usd', 'month', ARRAY['All Free features', 'Priority support', 'Advanced analytics'], now(), now()),
  (gen_random_uuid(), 'Enterprise', 'price_1S5R0AG6k6AX4x9MCbpaLJm3', 9999, 'usd', 'month', ARRAY['All Pro features', 'Dedicated account manager', 'Custom integrations'], now(), now());
