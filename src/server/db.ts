import fs from 'node:fs';
import path from 'node:path';

/**
 * Admin database: SQLite through Node's built-in `node:sqlite` (no extra dependency, no separate server).
 * The module is loaded through process.getBuiltinModule so the bundler never tries to resolve it.
 *
 * Where it lives:  ADMIN_DATA_DIR  (default ./data).  On the VPS point this at a folder OUTSIDE the release
 * directory (for example /home/odoo/jivadaya-web/shared/data) so deploys never replace it.
 */

type Db = {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: unknown[]): { changes: number | bigint; lastInsertRowid: number | bigint };
    get(...params: unknown[]): any;
    all(...params: unknown[]): any[];
  };
};

export function dataDir(): string {
  // Default is a sibling folder of the project, NOT inside it: the dev server watches the project folder and
  // would reload the page on every database write.
  const dir = process.env.ADMIN_DATA_DIR || path.resolve(process.cwd(), '..', 'jivadaya-data');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function uploadsDir(): string {
  const dir = process.env.UPLOADS_DIR || path.join(dataDir(), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS admin_users (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'active',
  created_at    TEXT NOT NULL,
  last_login    TEXT
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  ip         TEXT,
  user_agent TEXT
);

CREATE TABLE IF NOT EXISTS audit_log (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    TEXT,
  user_name  TEXT,
  action     TEXT NOT NULL,
  collection TEXT,
  record_id  TEXT,
  summary    TEXT,
  ip         TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_created ON audit_log(created_at DESC);

CREATE TABLE IF NOT EXISTS records (
  id         TEXT NOT NULL,
  collection TEXT NOT NULL,
  data       TEXT NOT NULL,
  status     TEXT,
  position   INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (collection, id)
);
CREATE INDEX IF NOT EXISTS idx_records_col_status ON records(collection, status);
CREATE INDEX IF NOT EXISTS idx_records_col_pos ON records(collection, position);

CREATE TABLE IF NOT EXISTS settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS media (
  id            TEXT PRIMARY KEY,
  filename      TEXT NOT NULL,
  original_name TEXT NOT NULL,
  mime          TEXT NOT NULL,
  size          INTEGER NOT NULL,
  url           TEXT NOT NULL,
  uploaded_by   TEXT,
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  phone         TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  verified      INTEGER NOT NULL DEFAULT 0,
  address       TEXT,
  created_at    TEXT NOT NULL,
  last_login    TEXT
);

CREATE TABLE IF NOT EXISTS customer_otps (
  email      TEXT NOT NULL,
  purpose    TEXT NOT NULL,
  code_hash  TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  attempts   INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (email, purpose)
);

CREATE TABLE IF NOT EXISTS customer_sessions (
  token_hash  TEXT PRIMARY KEY,
  customer_id TEXT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  expires_at  INTEGER NOT NULL,
  created_at  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS counters (
  name  TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);
`;

const g = globalThis as unknown as { __jivadayaAdminDb?: Db; __jivadayaSchemaV?: number };
const SCHEMA_VERSION = 2; // bump when SCHEMA gains tables so a running dev server picks them up

export function db(): Db {
  if (g.__jivadayaAdminDb) {
    if (g.__jivadayaSchemaV !== SCHEMA_VERSION) {
      g.__jivadayaAdminDb.exec(SCHEMA);
      g.__jivadayaSchemaV = SCHEMA_VERSION;
    }
    return g.__jivadayaAdminDb;
  }
  const sqlite = (process as any).getBuiltinModule('node:sqlite');
  const instance: Db = new sqlite.DatabaseSync(path.join(dataDir(), 'admin.db'));
  instance.exec(SCHEMA);
  g.__jivadayaSchemaV = SCHEMA_VERSION;
  g.__jivadayaAdminDb = instance;
  return instance;
}

export const now = () => new Date().toISOString();

/** Next number for a named counter (used for human references such as JVD-1042). */
export function nextCounter(name: string, start = 1000): number {
  const d = db();
  d.prepare('INSERT INTO counters(name, value) VALUES(?, ?) ON CONFLICT(name) DO UPDATE SET value = value + 1').run(name, start + 1);
  return d.prepare('SELECT value FROM counters WHERE name = ?').get(name).value as number;
}
