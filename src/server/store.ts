import crypto from 'node:crypto';
import { db, now, nextCounter } from './db';
import { HttpError } from './auth';
import { COLLECTION_MAP, SETTINGS_SECTIONS, type CollectionConfig, type Field } from '../admin/config';

export type RecordRow = Record<string, any> & {
  id: string;
  status: string | null;
  position: number;
  created_at: string;
  updated_at: string;
};

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

export function getConfig(key: string): CollectionConfig {
  const cfg = COLLECTION_MAP[key];
  if (!cfg) throw new HttpError(404, 'Unknown collection.');
  return cfg;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

function toRow(r: any): RecordRow {
  let data: Record<string, any> = {};
  try {
    data = JSON.parse(r.data);
  } catch {}
  return { ...data, id: r.id, status: r.status, position: r.position, created_at: r.created_at, updated_at: r.updated_at };
}

function coerce(field: Field, value: unknown): unknown {
  switch (field.type) {
    case 'number': {
      if (value === '' || value === null || value === undefined) return null;
      const n = Number(value);
      if (!Number.isFinite(n)) throw new HttpError(400, `${field.label} must be a number.`);
      if (field.min !== undefined && n < field.min) throw new HttpError(400, `${field.label} must be at least ${field.min}.`);
      return n;
    }
    case 'boolean':
      return value === true || value === 'true' || value === 1;
    case 'checks': {
      const arr = Array.isArray(value) ? value.map((v) => String(v).trim()) : [];
      const bad = arr.find((v) => field.options && !field.options.includes(v));
      if (bad) throw new HttpError(400, `${field.label}: "${bad}" is not an allowed choice.`);
      return arr.filter(Boolean);
    }
    case 'tags':
    case 'lines': {
      const arr = Array.isArray(value) ? value : typeof value === 'string' ? value.split('\n') : [];
      return arr.map((v) => String(v).trim()).filter(Boolean);
    }
    case 'rows': {
      const arr = Array.isArray(value) ? value : [];
      const cols = field.columns || [];
      return arr
        .map((row: any) => {
          const out: Record<string, unknown> = {};
          for (const c of cols) {
            const raw = row?.[c.key];
            out[c.key] = c.type === 'number' ? (raw === '' || raw == null ? 0 : Number(raw) || 0) : String(raw ?? '').trim();
          }
          return out;
        })
        .filter((row) => cols.some((c) => row[c.key] !== '' && row[c.key] !== 0));
    }
    case 'select': {
      const v = String(value ?? '').trim();
      if (v && field.options && !field.options.includes(v)) throw new HttpError(400, `${field.label}: "${v}" is not an allowed choice.`);
      if (v && field.optionsFrom) {
        const target = COLLECTION_MAP[field.optionsFrom];
        const found = db()
          .prepare(`SELECT 1 FROM records WHERE collection = ? AND json_extract(data, '$.${target.titleField}') = ?`)
          .get(field.optionsFrom, v);
        if (!found) throw new HttpError(400, `${field.label}: "${v}" is not in the list. Add it under ${target.label} first.`);
      }
      return v;
    }
    case 'email': {
      const v = String(value ?? '').trim();
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new HttpError(400, `${field.label} is not a valid email address.`);
      return v;
    }
    default:
      return String(value ?? '').trim();
  }
}

function isEmpty(v: unknown) {
  return v === '' || v === null || v === undefined || (Array.isArray(v) && v.length === 0);
}

/** Validate user input against the collection's fields. Unknown keys of an existing record are kept. */
function normalize(cfg: CollectionConfig, input: Record<string, any>, existing: Record<string, any> | null) {
  const out: Record<string, any> = existing ? { ...stripMeta(existing) } : {};
  for (const f of cfg.fields) {
    if (f.readOnly) {
      if (!existing && f.default !== undefined && out[f.key] === undefined) out[f.key] = f.default;
      continue;
    }
    if (!(f.key in input)) {
      if (!existing && f.default !== undefined && out[f.key] === undefined) out[f.key] = f.default;
      continue;
    }
    const v = coerce(f, input[f.key]);
    if (f.required && isEmpty(v)) throw new HttpError(400, `${f.label} is required.`);
    out[f.key] = v;
  }
  for (const f of cfg.fields) {
    if (f.required && !f.readOnly && isEmpty(out[f.key])) throw new HttpError(400, `${f.label} is required.`);
  }
  return out;
}

function stripMeta(row: Record<string, any>) {
  const { id, status, position, created_at, updated_at, ...rest } = row;
  return rest;
}

function validStatus(cfg: CollectionConfig, status: unknown): string | null {
  if (!cfg.statuses) return null;
  const s = String(status ?? cfg.defaultStatus ?? cfg.statuses[0].value);
  if (!cfg.statuses.some((x) => x.value === s)) throw new HttpError(400, 'Unknown status.');
  return s;
}

/** Collection-specific rules applied after validation. */
function applyRules(cfg: CollectionConfig, data: Record<string, any>, existing: RecordRow | null, id?: string) {
  const d = db();
  switch (cfg.key) {
    case 'orders': {
      const items = (data.items as { quantity: number; price: number }[]) || [];
      const sum = items.reduce((t, i) => t + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0);
      data.total = Math.round((sum + (Number(data.shipping) || 0) - (Number(data.discount) || 0)) * 100) / 100;
      break;
    }
    case 'coupons': {
      data.code = String(data.code || '').toUpperCase().replace(/\s+/g, '');
      const dup = d.prepare("SELECT id FROM records WHERE collection='coupons' AND json_extract(data,'$.code') = ? AND id != ?").get(data.code, id || '');
      if (dup) throw new HttpError(409, 'That coupon code already exists.');
      break;
    }
    case 'subscribers': {
      data.email = String(data.email || '').toLowerCase();
      const dup = d.prepare("SELECT id FROM records WHERE collection='subscribers' AND json_extract(data,'$.email') = ? AND id != ?").get(data.email, id || '');
      if (dup) throw new HttpError(409, 'That email is already subscribed.');
      break;
    }
    case 'reviews': {
      const r = Number(data.rating);
      data.rating = Math.min(5, Math.max(1, Math.round(r || 5)));
      break;
    }
  }
  return data;
}

/* ------------------------------------------------------------------ */
/* CRUD                                                                */
/* ------------------------------------------------------------------ */

export interface ListParams {
  q?: string;
  status?: string;
  filter?: string;
  page?: number;
  pageSize?: number;
}

const DEFAULT_CATEGORIES = ['Ancient Classics', 'Philosophy', 'Compassion & Veganism', 'Meditation', 'Children & Youth'];

/** Sites imported before Book categories existed get the shop's current tabs once, so books can be edited. */
export function ensureCategories() {
  const d = db();
  const has = (c: string) => (d.prepare('SELECT COUNT(*) AS n FROM records WHERE collection = ?').get(c).n as number) > 0;
  if (has('categories') || !has('books')) return;
  const t = now();
  const ins = d.prepare('INSERT INTO records(id, collection, data, status, position, created_at, updated_at) VALUES(?,?,?,?,?,?,?)');
  DEFAULT_CATEGORIES.forEach((name, i) => ins.run(slug(name), 'categories', JSON.stringify({ name, description: '' }), 'published', i, t, t));
}

export function listRecords(key: string, p: ListParams) {
  const cfg = getConfig(key);
  const d = db();
  if (key === 'categories') ensureCategories();
  const where: string[] = ['collection = ?'];
  const args: unknown[] = [key];

  if (p.status && p.status !== 'all') {
    where.push('status = ?');
    args.push(p.status);
  }
  if (p.filter && p.filter !== 'all' && cfg.filterField) {
    where.push(`json_extract(data, '$.${cfg.filterField.replace(/[^a-zA-Z0-9_]/g, '')}') = ?`);
    args.push(p.filter);
  }
  if (p.q && p.q.trim()) {
    const like = `%${p.q.trim().replace(/[\\%_]/g, (m) => '\\' + m)}%`;
    const parts = cfg.searchKeys.map((k) => `json_extract(data, '$.${k.replace(/[^a-zA-Z0-9_]/g, '')}') LIKE ? ESCAPE '\\'`);
    where.push(`(${parts.join(' OR ')})`);
    for (let i = 0; i < parts.length; i++) args.push(like);
  }
  const whereSql = where.join(' AND ');
  const order = cfg.sortable ? 'position ASC, created_at ASC' : 'created_at DESC';
  const pageSize = Math.min(100, Math.max(5, p.pageSize || 25));
  const page = Math.max(1, p.page || 1);

  const total = d.prepare(`SELECT COUNT(*) AS n FROM records WHERE ${whereSql}`).get(...args).n as number;
  const rows = d
    .prepare(`SELECT * FROM records WHERE ${whereSql} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .all(...args, pageSize, (page - 1) * pageSize)
    .map(toRow);

  const counts: Record<string, number> = {};
  for (const r of d.prepare('SELECT status, COUNT(*) AS n FROM records WHERE collection = ? GROUP BY status').all(key)) {
    counts[r.status ?? 'none'] = r.n;
  }
  return { rows, total, page, pageSize, counts };
}

export function getRecord(key: string, id: string): RecordRow {
  getConfig(key);
  const r = db().prepare('SELECT * FROM records WHERE collection = ? AND id = ?').get(key, id);
  if (!r) throw new HttpError(404, 'Record not found.');
  return toRow(r);
}

function newId(cfg: CollectionConfig, data: Record<string, any>) {
  const base = slug(String(data[cfg.titleField] || cfg.singular));
  const d = db();
  const unique = () => crypto.randomBytes(3).toString('hex');
  for (let i = 0; i < 5; i++) {
    const id = base ? `${base}-${unique()}` : `${cfg.key}-${unique()}`;
    if (!d.prepare('SELECT 1 FROM records WHERE collection = ? AND id = ?').get(cfg.key, id)) return id;
  }
  return `${cfg.key}-${crypto.randomUUID()}`;
}

export function createRecord(key: string, input: Record<string, any>) {
  const cfg = getConfig(key);
  if (cfg.canCreate === false) throw new HttpError(405, 'This list is filled by the website, not by hand.');
  const d = db();
  const id = newId(cfg, input);
  const data = normalize(cfg, input, null);
  if (cfg.refPrefix) data.ref = `${cfg.refPrefix}-${nextCounter(cfg.key)}`;
  applyRules(cfg, data, null, id);
  const status = validStatus(cfg, input.status);
  const position = ((d.prepare('SELECT MAX(position) AS m FROM records WHERE collection = ?').get(key).m as number | null) ?? -1) + 1;
  const t = now();
  d.prepare('INSERT INTO records(id, collection, data, status, position, created_at, updated_at) VALUES(?,?,?,?,?,?,?)').run(
    id,
    key,
    JSON.stringify(data),
    status,
    position,
    t,
    t
  );
  return getRecord(key, id);
}

/** Used by the public website forms: no admin required, still validated by the collection config. */
export function createFromSite(key: string, input: Record<string, any>) {
  return createRecordInternal(key, input);
}
function createRecordInternal(key: string, input: Record<string, any>) {
  const cfg = getConfig(key);
  const d = db();
  const id = newId(cfg, { [cfg.titleField]: input[cfg.titleField] || 'item' });
  const data = normalize(cfg, input, null);
  // read-only fields are filled by the website itself (the admin form cannot edit them)
  for (const f of cfg.fields) if (f.readOnly && f.key !== 'ref' && input[f.key] !== undefined) data[f.key] = f.type === 'number' ? Number(input[f.key]) || 0 : String(input[f.key]);
  if (cfg.refPrefix) data.ref = `${cfg.refPrefix}-${nextCounter(cfg.key)}`;
  applyRules(cfg, data, null, id);
  const status = validStatus(cfg, undefined);
  const t = now();
  const position = 0;
  d.prepare('INSERT INTO records(id, collection, data, status, position, created_at, updated_at) VALUES(?,?,?,?,?,?,?)').run(
    id,
    key,
    JSON.stringify(data),
    status,
    position,
    t,
    t
  );
  return getRecord(key, id);
}

export function updateRecord(key: string, id: string, input: Record<string, any>) {
  const cfg = getConfig(key);
  const existing = getRecord(key, id);
  const data = normalize(cfg, input, existing);
  applyRules(cfg, data, existing, id);
  const status = 'status' in input ? validStatus(cfg, input.status) : existing.status;
  db().prepare('UPDATE records SET data = ?, status = ?, updated_at = ? WHERE collection = ? AND id = ?').run(
    JSON.stringify(data),
    status,
    now(),
    key,
    id
  );
  // renaming a category keeps its books in it
  if (key === 'categories' && existing.name && data.name && existing.name !== data.name) {
    db().prepare("UPDATE records SET data = json_set(data, '$.category', ?) WHERE collection = 'books' AND json_extract(data, '$.category') = ?").run(data.name, existing.name);
  }
  return getRecord(key, id);
}

export function deleteRecords(key: string, ids: string[]) {
  getConfig(key);
  const d = db();
  if (key === 'categories') {
    for (const id of ids) {
      const cat = d.prepare('SELECT data FROM records WHERE collection = ? AND id = ?').get(key, id);
      if (!cat) continue;
      const name = JSON.parse(cat.data).name;
      const used = d.prepare("SELECT COUNT(*) AS n FROM records WHERE collection = 'books' AND json_extract(data, '$.category') = ?").get(name).n as number;
      if (used) throw new HttpError(409, `"${name}" still has ${used} book${used > 1 ? 's' : ''}. Move them to another category first.`);
    }
  }
  const stmt = d.prepare('DELETE FROM records WHERE collection = ? AND id = ?');
  let n = 0;
  for (const id of ids) n += Number(stmt.run(key, id).changes);
  return n;
}

export function setStatus(key: string, ids: string[], status: string) {
  const cfg = getConfig(key);
  const s = validStatus(cfg, status);
  const d = db();
  const stmt = d.prepare('UPDATE records SET status = ?, data = json_set(data, \'$.status\', ?), updated_at = ? WHERE collection = ? AND id = ?');
  let n = 0;
  for (const id of ids) n += Number(stmt.run(s, s, now(), key, id).changes);
  return n;
}

export function reorder(key: string, ids: string[]) {
  const cfg = getConfig(key);
  if (!cfg.sortable) throw new HttpError(400, 'This list is not manually ordered.');
  const d = db();
  const stmt = d.prepare('UPDATE records SET position = ? WHERE collection = ? AND id = ?');
  ids.forEach((id, i) => stmt.run(i, key, id));
}

export function duplicateRecord(key: string, id: string) {
  const cfg = getConfig(key);
  const src = getRecord(key, id);
  const data = stripMeta(src);
  const titleKey = cfg.titleField;
  data[titleKey] = `${data[titleKey]} (copy)`;
  delete data.ref;
  const newIdValue = newId(cfg, data);
  const d = db();
  const position = ((d.prepare('SELECT MAX(position) AS m FROM records WHERE collection = ?').get(key).m as number | null) ?? -1) + 1;
  const t = now();
  d.prepare('INSERT INTO records(id, collection, data, status, position, created_at, updated_at) VALUES(?,?,?,?,?,?,?)').run(
    newIdValue,
    key,
    JSON.stringify(data),
    cfg.statuses ? (cfg.statuses.find((s) => s.value === 'draft') ? 'draft' : src.status) : null,
    position,
    t,
    t
  );
  return getRecord(key, newIdValue);
}

/* ------------------------------------------------------------------ */
/* CSV export                                                          */
/* ------------------------------------------------------------------ */

export function exportCsv(key: string): string {
  const cfg = getConfig(key);
  const rows = db().prepare('SELECT * FROM records WHERE collection = ? ORDER BY created_at DESC').all(key).map(toRow);
  const cols = cfg.fields.filter((f) => f.type !== 'image' || true);
  const header = ['id', ...cols.map((f) => f.label), 'Status', 'Created', 'Updated'];
  const esc = (v: unknown) => {
    let s = v === null || v === undefined ? '' : Array.isArray(v) ? v.map((x) => (typeof x === 'object' ? JSON.stringify(x) : x)).join(' | ') : String(v);
    // block spreadsheet formula injection
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const lines = [header.map(esc).join(',')];
  for (const r of rows) {
    lines.push([r.id, ...cols.map((f) => r[f.key]), r.status, r.created_at, r.updated_at].map(esc).join(','));
  }
  return '﻿' + lines.join('\r\n');
}

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */

export function readSettings(): Record<string, Record<string, any>> {
  const stored: Record<string, any> = {};
  for (const r of db().prepare('SELECT key, value FROM settings').all()) {
    try {
      stored[r.key] = JSON.parse(r.value);
    } catch {}
  }
  const out: Record<string, Record<string, any>> = {};
  for (const section of SETTINGS_SECTIONS) {
    out[section.key] = {};
    for (const f of section.fields) {
      out[section.key][f.key] = stored[section.key]?.[f.key] ?? (f.default !== undefined ? f.default : f.type === 'number' ? null : '');
    }
  }
  return out;
}

export function writeSettings(sectionKey: string, input: Record<string, any>) {
  const section = SETTINGS_SECTIONS.find((s) => s.key === sectionKey);
  if (!section) throw new HttpError(404, 'Unknown settings section.');
  const data: Record<string, any> = {};
  for (const f of section.fields) {
    const v = coerce(f, input[f.key]);
    if (f.type === 'url' && v && !/^https?:\/\//i.test(String(v))) throw new HttpError(400, `${f.label} must start with http:// or https://`);
    data[f.key] = v;
  }
  db()
    .prepare('INSERT INTO settings(key, value, updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at')
    .run(sectionKey, JSON.stringify(data), now());
  return data;
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

export function dashboardStats() {
  const d = db();
  const count = (col: string, status?: string) =>
    (status
      ? d.prepare('SELECT COUNT(*) AS n FROM records WHERE collection = ? AND status = ?').get(col, status)
      : d.prepare('SELECT COUNT(*) AS n FROM records WHERE collection = ?').get(col)
    ).n as number;

  const revenue = d
    .prepare("SELECT COALESCE(SUM(json_extract(data,'$.total')),0) AS s FROM records WHERE collection='orders' AND status != 'cancelled' AND json_extract(data,'$.paymentStatus') = 'Paid'")
    .get().s as number;

  // submissions per day for the last 14 days
  // days are UTC calendar days so they line up with the stored ISO timestamps
  const days: { date: string; count: number }[] = [];
  const todayUtc = new Date().toISOString().slice(0, 10);
  const start = new Date(todayUtc + 'T00:00:00Z');
  start.setUTCDate(start.getUTCDate() - 13);
  const perDay = new Map<string, number>();
  for (const r of d.prepare("SELECT substr(created_at,1,10) AS day, COUNT(*) AS n FROM records WHERE collection='submissions' AND created_at >= ? GROUP BY day").all(start.toISOString())) {
    perDay.set(r.day, r.n);
  }
  for (let i = 0; i < 14; i++) {
    const dt = new Date(start);
    dt.setUTCDate(start.getUTCDate() + i);
    const key = dt.toISOString().slice(0, 10);
    days.push({ date: key, count: perDay.get(key) || 0 });
  }

  const recentSubmissions = d
    .prepare("SELECT * FROM records WHERE collection='submissions' ORDER BY created_at DESC LIMIT 6")
    .all()
    .map(toRow);
  const recentOrders = d.prepare("SELECT * FROM records WHERE collection='orders' ORDER BY created_at DESC LIMIT 5").all().map(toRow);
  const recentActivity = d.prepare('SELECT * FROM audit_log ORDER BY id DESC LIMIT 8').all();

  return {
    counts: {
      team: count('team'),
      books: count('books'),
      events: count('events'),
      news: count('news'),
      testimonials: count('testimonials'),
      courses: count('courses'),
      newMessages: count('submissions', 'new'),
      messages: count('submissions'),
      subscribers: count('subscribers', 'subscribed'),
      pendingReviews: count('reviews', 'pending'),
      pendingOrders: count('orders', 'pending'),
      orders: count('orders'),
      customers: count('customers'),
      drafts: count('news', 'draft') + count('events', 'draft') + count('books', 'draft'),
    },
    revenue,
    days,
    recentSubmissions,
    recentOrders,
    recentActivity,
    media: (d.prepare('SELECT COUNT(*) AS n FROM media').get().n as number) || 0,
  };
}

/* ------------------------------------------------------------------ */
/* Import of the existing website data                                 */
/* ------------------------------------------------------------------ */

export async function seedFromSite(): Promise<Record<string, { added: number; skipped: number }>> {
  const [{ BOOKS_DATA }, { EVENTS_DATA }, { NEWS_DATA }, { TEAM_MEMBERS }, { TESTIMONIALS_DATA }, { SERVICES_DATA }, { COURSES_DATA }, { SEVA_POSITIONS }, { FAQS_DATA }, { OFFERINGS_DATA }, { SELECTED_WORKS }] = await Promise.all([
    import('../data/books'),
    import('../data/events'),
    import('../data/news'),
    import('../data/team'),
    import('../data/testimonials'),
    import('../data/services'),
    import('../data/courses'),
    import('../data/positions'),
    import('../data/faqs'),
    import('../data/offerings'),
    import('../data/bookings'),
  ]);

  const sources: Record<string, any[]> = {
    // the category tabs the shop shows today, in their current order
    categories: ['Ancient Classics', 'Philosophy', 'Compassion & Veganism', 'Meditation', 'Children & Youth'].map((name) => ({ id: slug(name), name, description: '' })),
    books: BOOKS_DATA,
    events: EVENTS_DATA,
    news: NEWS_DATA,
    team: TEAM_MEMBERS,
    testimonials: TESTIMONIALS_DATA,
    services: SERVICES_DATA,
    courses: COURSES_DATA,
    positions: SEVA_POSITIONS,
    faqs: FAQS_DATA,
    offerings: OFFERINGS_DATA,
    bookings: SELECTED_WORKS,
  };

  const d = db();
  const result: Record<string, { added: number; skipped: number }> = {};
  const insert = d.prepare('INSERT INTO records(id, collection, data, status, position, created_at, updated_at) VALUES(?,?,?,?,?,?,?)');
  const exists = d.prepare('SELECT 1 FROM records WHERE collection = ? AND id = ?');
  const t = now();

  for (const [key, items] of Object.entries(sources)) {
    let added = 0;
    let skipped = 0;
    items.forEach((item, i) => {
      const id = String(item.id || `${key}-${i + 1}`);
      if (exists.get(key, id)) {
        skipped++;
        return;
      }
      const { id: _drop, ...data } = item;
      insert.run(id, key, JSON.stringify(data), key === 'positions' ? 'open' : 'published', i, t, t);
      added++;
    });
    result[key] = { added, skipped };
  }
  return result;
}
