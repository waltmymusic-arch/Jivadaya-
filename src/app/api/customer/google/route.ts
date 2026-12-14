import crypto from 'node:crypto';
import { HttpError } from '@/server/auth';
import { db, now } from '@/server/db';
import { hashPassword } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { getConfig } from '@/server/appconfig';
import { findByEmail, markVerified, normEmail, startCustomerSession, toCustomer } from '@/server/customers';

/**
 * Sign in / sign up with a Google ID token. The token is verified with Google (signature, audience = our client id,
 * not expired, email verified) — the browser's word is never trusted on its own.
 */
export const POST = handler(async (req: Request) => {
  const clientId = getConfig('GOOGLE_CLIENT_ID');
  if (!clientId) throw new HttpError(503, 'Google sign-in is not set up yet (GOOGLE client id missing).');
  const { credential } = await readJson<{ credential?: string }>(req);
  if (!credential || typeof credential !== 'string') throw new HttpError(400, 'Missing Google credential.');

  const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`, { cache: 'no-store' });
  if (!res.ok) throw new HttpError(401, 'Google could not verify this sign-in. Please try again.');
  const info = (await res.json()) as Record<string, string>;
  if (info.aud !== clientId) throw new HttpError(401, 'This Google sign-in is not meant for this site.');
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(info.iss)) throw new HttpError(401, 'Untrusted Google sign-in.');
  if (Number(info.exp) * 1000 < Date.now()) throw new HttpError(401, 'This Google sign-in has expired. Please try again.');
  if (String(info.email_verified) !== 'true') throw new HttpError(401, 'Your Google email is not verified.');

  const email = normEmail(info.email);
  if (!email) throw new HttpError(401, 'Google did not share an email address.');
  const name = String(info.name || info.given_name || email.split('@')[0]).slice(0, 120);

  let row = findByEmail(email);
  if (!row) {
    const id = crypto.randomUUID();
    // Google accounts have no site password: store an unguessable one so password login can never match.
    db()
      .prepare('INSERT INTO customers(id,name,email,phone,password_hash,verified,address,created_at) VALUES(?,?,?,?,?,1,NULL,?)')
      .run(id, name, email, '', hashPassword(crypto.randomBytes(32).toString('hex')), now());
    row = findByEmail(email);
  } else if (!row.verified) {
    // Google has proven they own this email, so a half-finished sign-up can be completed.
    // Also discard the password that was typed in the unfinished sign-up: someone else may have used this email.
    db().prepare('UPDATE customers SET password_hash = ? WHERE email = ?').run(hashPassword(crypto.randomBytes(32).toString('hex')), email);
    markVerified(email);
    row = findByEmail(email);
  }
  await startCustomerSession(row.id);
  return json({ ok: true, customer: toCustomer(row) });
});
