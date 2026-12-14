import crypto from 'node:crypto';
import { db, now } from '@/server/db';
import { audit, clientIp, createSession, hashPassword, userCount, validatePassword, HttpError } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';

/** First-run only: creates the owner account while no admin user exists. */
export const POST = handler(async (req: Request) => {
  if (userCount() > 0) throw new HttpError(403, 'Setup is already complete.');
  const body = await readJson<{ name?: string; email?: string; password?: string }>(req);
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  if (!name) throw new HttpError(400, 'Enter your name.');
  if (!email || /\s/.test(email)) throw new HttpError(400, 'Enter a user ID (no spaces).');
  const pwError = validatePassword(password);
  if (pwError) throw new HttpError(400, pwError);

  const id = crypto.randomUUID();
  db()
    .prepare('INSERT INTO admin_users(id, name, email, password_hash, role, status, created_at) VALUES(?,?,?,?,?,?,?)')
    .run(id, name, email, hashPassword(password), 'owner', 'active', now());
  const ip = clientIp(req);
  await createSession(id, ip, req.headers.get('user-agent') || '');
  audit({ id, name }, 'setup', { summary: 'Owner account created', ip });
  return json({ ok: true });
});
