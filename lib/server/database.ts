import { mkdirSync } from "node:fs";
import path from "node:path";

// node:sqlite is available in Node 22.13+; kept server-only and outside client bundles.
type Value = string | number | null;
type Statement = { run(...values: Value[]): unknown; get(...values: Value[]): unknown; all(...values: Value[]): unknown[] };
type Database = { exec(sql: string): void; prepare(sql: string): Statement };
let connection: Database | undefined;

export function database(): Database {
  if (connection) return connection;
  const directory = process.env.PAWSHION_DATA_DIR || path.join(process.cwd(), ".data");
  mkdirSync(directory, { recursive: true });
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as { DatabaseSync: new (file: string) => Database };
  const db = new DatabaseSync(path.join(directory, "pawshion.sqlite"));
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS accounts (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, password_hash TEXT NOT NULL, active_pet_id TEXT);
    CREATE TABLE IF NOT EXISTS sessions (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), expires_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS pets (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), profile TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), pet_name TEXT NOT NULL, lines TEXT NOT NULL, total INTEGER NOT NULL, shipping TEXT NOT NULL, status TEXT NOT NULL, created_at TEXT NOT NULL, request_key TEXT NOT NULL, UNIQUE(account_id, request_key));
    CREATE TABLE IF NOT EXISTS gold_requests (account_id TEXT PRIMARY KEY REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), price INTEGER NOT NULL, requested_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS gold_memberships (id TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), pet_id TEXT NOT NULL REFERENCES pets(id), starts_at TEXT NOT NULL, expires_at TEXT NOT NULL, payment_reference TEXT NOT NULL UNIQUE);
    CREATE TABLE IF NOT EXISTS secret_boxes (id TEXT PRIMARY KEY, membership_id TEXT NOT NULL REFERENCES gold_memberships(id), pet_id TEXT NOT NULL REFERENCES pets(id), occasion TEXT NOT NULL, due_date TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'scheduled', UNIQUE(membership_id, occasion, due_date));
    CREATE TABLE IF NOT EXISTS auth_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, resets_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS password_resets (token_hash TEXT PRIMARY KEY, account_id TEXT NOT NULL REFERENCES accounts(id), expires_at INTEGER NOT NULL);
  `);
  connection = db;
  return db;
}

export function transaction<T>(fn: (db: Database) => T): T {
  const db = database();
  db.exec("BEGIN IMMEDIATE");
  try { const result = fn(db); db.exec("COMMIT"); return result; }
  catch (error) { db.exec("ROLLBACK"); throw error; }
}
