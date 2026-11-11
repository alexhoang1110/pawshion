import { AsyncLocalStorage } from "node:async_hooks";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { Pool, type PoolClient } from "pg";
import { ACCOUNT_SCHEMA } from "./schema.ts";

type Value = string | number | null;
type Statement = { run(...values: Value[]): Promise<unknown>; get(...values: Value[]): Promise<unknown>; all(...values: Value[]): Promise<unknown[]> };
type Database = { exec(sql: string): Promise<void>; prepare(sql: string): Statement };
type SqliteStatement = { run(...values: Value[]): unknown; all(...values: Value[]): unknown[] };
type Sqlite = { exec(sql: string): void; prepare(sql: string): SqliteStatement };
const context = new AsyncLocalStorage<PoolClient | "sqlite">();
let sqlite: Sqlite | undefined;
let pool: Pool | undefined;
let initialized: Promise<void> | undefined;
let queue: Promise<void> = Promise.resolve();

export class AccountStorageError extends Error {
  constructor() {
    super(process.env.VERCEL && !process.env.DATABASE_URL
      ? "Account storage is not configured for this deployment. Sign-in is unavailable. Please contact hello@pawshion.com."
      : "Account storage is unavailable. Please try again later or contact hello@pawshion.com.");
    this.name = "AccountStorageError";
  }
}

function storageError(error: unknown): never {
  const code = typeof error === "object" && error && "code" in error ? String(error.code) : "unknown";
  // Never log connection strings, credentials or query parameters.
  console.error("Account database unavailable", { code });
  throw new AccountStorageError();
}

async function exclusive<T>(fn: () => T | Promise<T>): Promise<T> {
  const previous = queue;
  let release!: () => void;
  queue = new Promise<void>(resolve => { release = resolve; });
  await previous;
  try { return await fn(); } finally { release(); }
}

function localDatabase(): Sqlite {
  if (sqlite) return sqlite;
  try {
    const directory = process.env.PAWSHION_DATA_DIR || path.join(process.cwd(), ".data");
    mkdirSync(directory, { recursive: true });
    const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as { DatabaseSync: new (file: string) => Sqlite };
    const db = new DatabaseSync(path.join(directory, "pawshion.sqlite"));
    db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
    db.exec(ACCOUNT_SCHEMA);
    sqlite = db;
    return db;
  } catch (error) { return storageError(error); }
}

function postgres(): Pool {
  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 10000, idleTimeoutMillis: 10000, allowExitOnIdle: true });
    pool.on("error", () => { console.error("Idle account database connection failed"); });
  }
  return pool;
}

async function ready(): Promise<void> {
  if (!initialized) {
    initialized = (async () => {
      const client = await postgres().connect();
      try {
        await client.query("BEGIN");
        // Serialize first-run schema creation across concurrent Vercel instances.
        await client.query("SELECT pg_advisory_xact_lock(727412001)");
        await client.query(ACCOUNT_SCHEMA);
        await client.query("COMMIT");
      } catch (error) { await client.query("ROLLBACK"); throw error; }
      finally { client.release(); }
    })().catch(error => { initialized = undefined; return storageError(error); });
  }
  await initialized;
}

// Application queries use ? only as parameter placeholders, never in SQL literals.
function pgSql(sql: string) { let index = 0; return sql.replace(/\?/g, () => `$${++index}`); }

async function query(sql: string, values: Value[], mode: "run" | "all"): Promise<unknown> {
  if (process.env.DATABASE_URL) {
    await ready();
    const active = context.getStore();
    const client = active && active !== "sqlite" ? active : postgres();
    try {
      const result = await client.query(pgSql(sql), values);
      return mode === "all" ? result.rows : result.rowCount;
    } catch (error) {
      const code = typeof error === "object" && error && "code" in error ? String(error.code) : "";
      if (/^(08|57P|53)/.test(code) || ["ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "ENOTFOUND", "EHOSTUNREACH"].includes(code)) return storageError(error);
      throw error;
    }
  }
  if (process.env.VERCEL) throw new AccountStorageError();
  const execute = () => {
    const statement = localDatabase().prepare(sql);
    return mode === "all" ? statement.all(...values) : statement.run(...values);
  };
  return context.getStore() === "sqlite" ? execute() : exclusive(execute);
}

const adapter: Database = {
  async exec(sql) {
    if (process.env.DATABASE_URL) {
      await ready();
      const active = context.getStore();
      await (active && active !== "sqlite" ? active : postgres()).query(sql);
    } else {
      if (process.env.VERCEL) throw new AccountStorageError();
      if (context.getStore() === "sqlite") localDatabase().exec(sql);
      else await exclusive(() => localDatabase().exec(sql));
    }
  },
  prepare(sql) {
    return {
      run: (...values) => query(sql, values, "run"),
      all: async (...values) => await query(sql, values, "all") as unknown[],
      get: async (...values) => (await query(sql, values, "all") as unknown[])[0],
    };
  },
};

export function database(): Database { return adapter; }

export async function transaction<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  if (context.getStore()) return fn(adapter);
  if (process.env.DATABASE_URL) {
    await ready();
    const client = await postgres().connect();
    try {
      await client.query("BEGIN");
      const result = await context.run(client, () => fn(adapter));
      await client.query("COMMIT");
      return result;
    } catch (error) { await client.query("ROLLBACK"); throw error; }
    finally { client.release(); }
  }
  if (process.env.VERCEL) throw new AccountStorageError();
  return exclusive(async () => {
    const db = localDatabase();
    db.exec("BEGIN IMMEDIATE");
    try {
      const result = await context.run("sqlite", () => fn(adapter));
      db.exec("COMMIT");
      return result;
    } catch (error) { db.exec("ROLLBACK"); throw error; }
  });
}
