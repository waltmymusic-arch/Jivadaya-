import crypto from 'node:crypto';
import { db, now } from '@/server/db';
import { audit, clientIp, hashPassword, requireOwner, requireUser, validatePassword, HttpError } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { ROLE_LABELS, type Role } from '@/admin/config';

const publicUser = (u: any) => ({ id: u.id, name: u.name, email: u.email, role: u.role, status: u.status, created_at: u.created_at, last_login: u.last_login });

export const GET = handler(async (req: Request) => {
  // everyone signed in can see the team list; only the owner can change it
  await requireUser(req, 'system', 'read');
  const rows = db().prepare('SELECT * FROM admin_users ORDER BY created_at ASC').all().map(publicUser);
  return json({ users: rows });
});

export const POST = handler(async (req: Request) => {
  const owner = await requireOwner(req);
  const body = await readJson<{ name?: string; email?: string; role?: string; password?: string }>(req);
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const role = String(body.role || '') as Role;
  const password = String(body.password || '');
  if (!name) throw new HttpError(400, 'Enter a name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
  if (!(role in ROLE_LABELS) || role === 'owner') throw new HttpError(400, 'Choose a role.');
  const pwError = validatePassword(password);
  if (pwError) throw new HttpError(400, pwError);
  if (db().prepare('SELECT 1 FROM admin_users WHERE email = ?').get(email)) throw new HttpError(409, 'A user with that email already exists.');

  const id = crypto.randomUUID();
  db()
    .prepare('INSERT INTO admin_users(id, name, email, password_hash, role, status, created_at) VALUES(?,?,?,?,?,?,?)')
    .run(id, name, email, hashPassword(password), role, 'active', now());
  audit(owner, 'user_create', { collection: 'users', recordId: id, summary: `${name} (${ROLE_LABELS[role]})`, ip: clientIp(req) });
  return json(publicUser(db().prepare('SELECT * FROM admin_users WHERE id = ?').get(id)), 201);
});
