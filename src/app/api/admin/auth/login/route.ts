import { db } from '@/server/db';
import { audit, clientIp, createSession, hashPassword, throttleCheck, throttleClear, throttleFail, verifyPassword, HttpError } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';

// A throwaway hash so unknown emails take as long to reject as wrong passwords.
const DUMMY = hashPassword('not-a-real-password-1');

export const POST = handler(async (req: Request) => {
  const body = await readJson<{ email?: string; password?: string }>(req);
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const ip = clientIp(req);
  const key = `${ip}|${email}`;

  if (!email || !password) throw new HttpError(400, 'Enter your user ID and password.');
  if (!throttleCheck(key)) throw new HttpError(429, 'Too many attempts. Try again in 15 minutes.');

  const user = db().prepare('SELECT * FROM admin_users WHERE email = ?').get(email);
  const ok = verifyPassword(password, user ? user.password_hash : DUMMY);
  if (!user || !ok || user.status !== 'active') {
    throttleFail(key);
    audit(user ? { id: user.id, name: user.name } : null, 'login_failed', { summary: email, ip });
    throw new HttpError(401, 'User ID or password is incorrect.');
  }

  throttleClear(key);
  await createSession(user.id, ip, req.headers.get('user-agent') || '');
  audit({ id: user.id, name: user.name }, 'login', { ip });
  return json({ ok: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
