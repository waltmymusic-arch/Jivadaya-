import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db, now } from './db';
import { can, type PermGroup, type Role } from '../admin/config';

export const SESSION_COOKIE = 'jd_admin';
const SESSION_DAYS = 7;

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

/* ---------------- passwords (scrypt) ---------------- */

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('hex')}$${hash.toString('hex')}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, saltHex, hashHex] = stored.split('$');
  if (scheme !== 'scrypt' || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), expected.length, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(actual, expected);
}

export function validatePassword(password: string): string | null {
  // Local development only: a short password is allowed so you can test quickly. Production stays strict.
  if (process.env.NODE_ENV !== 'production') return typeof password === 'string' && password.length >= 3 ? null : 'Password must be at least 3 characters.';
  if (typeof password !== 'string' || password.length < 10) return 'Password must be at least 10 characters.';
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) return 'Password needs at least one letter and one number.';
  return null;
}

/* ---------------- sessions ---------------- */

const sha = (v: string) => crypto.createHash('sha256').update(v).digest('hex');

export async function createSession(userId: string, ip: string, userAgent: string) {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = Date.now() + SESSION_DAYS * 24 * 3600 * 1000;
  const d = db();
  d.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
  d.prepare('INSERT INTO sessions(token_hash, user_id, expires_at, created_at, ip, user_agent) VALUES(?,?,?,?,?,?)').run(
    sha(token),
    userId,
    expires,
    now(),
    ip,
    userAgent.slice(0, 200)
  );
  d.prepare('UPDATE admin_users SET last_login = ? WHERE id = ?').run(now(), userId);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 3600,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) db().prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha(token));
  store.delete(SESSION_COOKIE);
}

export async function currentUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.status, s.expires_at
         FROM sessions s JOIN admin_users u ON u.id = s.user_id
        WHERE s.token_hash = ?`
    )
    .get(sha(token));
  if (!row || row.status !== 'active' || row.expires_at < Date.now()) return null;
  return { id: row.id, name: row.name, email: row.email, role: row.role as Role };
}

export function userCount(): number {
  return db().prepare('SELECT COUNT(*) AS n FROM admin_users').get().n as number;
}

/* ---------------- login throttle (in memory, per email + ip) ---------------- */

const attempts = new Map<string, { n: number; first: number }>();
const WINDOW = 15 * 60 * 1000;
const MAX_ATTEMPTS = 6;

export function throttleCheck(key: string): boolean {
  const a = attempts.get(key);
  if (!a) return true;
  if (Date.now() - a.first > WINDOW) {
    attempts.delete(key);
    return true;
  }
  return a.n < MAX_ATTEMPTS;
}
export function throttleFail(key: string) {
  const a = attempts.get(key);
  if (!a || Date.now() - a.first > WINDOW) attempts.set(key, { n: 1, first: Date.now() });
  else a.n += 1;
}
export function throttleClear(key: string) {
  attempts.delete(key);
}

/* ---------------- audit ---------------- */

export function audit(
  user: { id: string; name: string } | null,
  action: string,
  opts: { collection?: string; recordId?: string; summary?: string; ip?: string } = {}
) {
  db()
    .prepare('INSERT INTO audit_log(user_id, user_name, action, collection, record_id, summary, ip, created_at) VALUES(?,?,?,?,?,?,?,?)')
    .run(user?.id ?? null, user?.name ?? null, action, opts.collection ?? null, opts.recordId ?? null, opts.summary ?? null, opts.ip ?? null, now());
}

/* ---------------- guards for route handlers ---------------- */

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0].trim() : req.headers.get('x-real-ip')) || 'local';
}

/** Mutating requests must come from this site (blocks cross-site form posts even though the cookie is SameSite=Lax). */
function assertSameOrigin(req: Request) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return;
  const origin = req.headers.get('origin');
  if (!origin) return;
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  try {
    if (new URL(origin).host !== host) throw new HttpError(403, 'Cross-site request blocked.');
  } catch (e) {
    if (e instanceof HttpError) throw e;
    throw new HttpError(403, 'Bad origin.');
  }
}

export async function requireUser(req: Request, group?: PermGroup, action: 'read' | 'write' = 'read'): Promise<SessionUser> {
  assertSameOrigin(req);
  const user = await currentUser();
  if (!user) throw new HttpError(401, 'Please sign in.');
  if (group && !can(user.role, group, action)) throw new HttpError(403, 'Your role does not allow this.');
  return user;
}

export async function requireRoles(req: Request, roles: Role[], message = 'Your role does not allow this.'): Promise<SessionUser> {
  const user = await requireUser(req);
  if (!roles.includes(user.role)) throw new HttpError(403, message);
  return user;
}

export const requireOwner = (req: Request) => requireRoles(req, ['owner'], 'Only the owner can manage users.');
export const requireOwnerOrAdmin = (req: Request) => requireRoles(req, ['owner', 'admin'], 'Only an owner or administrator can do this.');
