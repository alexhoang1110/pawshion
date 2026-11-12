export const ACCOUNT_SCHEMA = `
    CREATE TABLE IF NOT EXISTS accounts (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, password_hash TEXT NOT NULL, active_pet_id TEXT);
    CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), expires_at BIGINT NOT NULL);
    CREATE TABLE IF NOT EXISTS pets (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), profile TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), pet_name TEXT NOT NULL, lines TEXT NOT NULL, total INTEGER NOT NULL, shipping TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL, request_key TEXT NOT NULL, UNIQUE(account_id, request_key));
    CREATE TABLE IF NOT EXISTS order_cancellations (order_id TEXT PRIMARY KEY REFERENCES orders(id), account_id TEXT NOT NULL REFERENCES accounts(id), cancelled_at TEXT NOT NULL, refund_amount INTEGER NOT NULL, refund_status TEXT NOT NULL, email_status TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS gold_requests (account_id TEXT PRIMARY KEY REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), price INTEGER NOT NULL, requested_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS gold_memberships (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), starts_at TEXT NOT NULL, expires_at TEXT NOT NULL, payment_reference TEXT NOT NULL UNIQUE);
    CREATE TABLE IF NOT EXISTS gold_cancellation_requests (membership_id TEXT PRIMARY KEY REFERENCES gold_memberships(id), requested_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS secret_boxes (id TEXT PRIMARY KEY, membership_id TEXT NOT NULL REFERENCES gold_memberships(id), pet_id TEXT NOT NULL REFERENCES pets(id), occasion TEXT NOT NULL, due_date TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'scheduled', UNIQUE(membership_id, occasion, due_date));
    CREATE TABLE IF NOT EXISTS auth_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, resets_at BIGINT NOT NULL);
    CREATE TABLE IF NOT EXISTS password_resets (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), expires_at BIGINT NOT NULL);
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, account_id TEXT, created_at TEXT NOT NULL, discount_code TEXT NOT NULL);
`;
