import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { db, now } from './db';
import { hashPassword, verifyPassword, HttpError } from './auth';
import { getConfig } from './appconfig';

/**
 * Customer accounts for the public shop (separate from admin users).
 * Sign-up is confirmed with a 6-digit code emailed to the address, so an email can't be claimed by someone else.
 *
 * Email delivery (set in the server environment):
 *   RESEND_API_KEY   API key from resend.com (free tier is enough to start)
 *   MAIL_FROM        e.g. "Jivadaya <noreply@jivadaya.org>" (the domain must be verified in Resend)
 * Without them, in development the code is printed in the server console and returned to the page (dev only);
 * in production the sign-up fails with a clear message instead of pretending to send.
 */

export const CUSTOMER_COOKIE = 'jd_customer';
const SESSION_DAYS = 30;
const OTP_TTL = 10 * 60 * 1000;
const OTP_COOLDOWN = 45 * 1000;
const OTP_MAX_ATTEMPTS = 5;

const sha = (v: string) => crypto.createHash('sha256').update(v).digest('hex');
const EMAIL_RX = /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

export const normEmail = (v: unknown) => String(v ?? '').trim().toLowerCase();
export const isEmail = (v: string) => EMAIL_RX.test(v) && !v.includes('..');

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  verified: boolean;
  address: Record<string, string> | null;
}

function rowToCustomer(r: any): Customer {
  let address: Record<string, string> | null = null;
  try {
    address = r.address ? JSON.parse(r.address) : null;
  } catch {
    address = null;
  }
  return { id: r.id, name: r.name, email: r.email, phone: r.phone, verified: !!r.verified, address };
}

export const findByEmail = (email: string) => db().prepare('SELECT * FROM customers WHERE email = ?').get(email) as any | undefined;

export function createOrUpdateUnverified(input: { name: string; email: string; phone: string; password: string; address: unknown }) {
  const d = db();
  const existing = findByEmail(input.email);
  if (existing?.verified) throw new HttpError(409, 'This email is already registered. Please log in instead.');
  const address = JSON.stringify(input.address ?? null);
  if (existing) {
    d.prepare('UPDATE customers SET name=?, phone=?, password_hash=?, address=? WHERE id=?').run(
      input.name,
      input.phone,
      hashPassword(input.password),
      address,
      existing.id
    );
    return existing.id as string;
  }
  const id = crypto.randomUUID();
  d.prepare('INSERT INTO customers(id,name,email,phone,password_hash,verified,address,created_at) VALUES(?,?,?,?,?,0,?,?)').run(
    id,
    input.name,
    input.email,
    input.phone,
    hashPassword(input.password),
    address,
    now()
  );
  return id;
}

export function checkPassword(row: any, password: string) {
  return verifyPassword(password, row.password_hash);
}

/* ---------------- one-time codes ---------------- */

export async function sendEmailCode(email: string, name: string, purpose = 'signup'): Promise<{ devCode?: string }> {
  const d = db();
  const prev = d.prepare('SELECT created_at FROM customer_otps WHERE email=? AND purpose=?').get(email, purpose);
  if (prev && Date.now() - prev.created_at < OTP_COOLDOWN) {
    const wait = Math.ceil((OTP_COOLDOWN - (Date.now() - prev.created_at)) / 1000);
    throw new HttpError(429, `Please wait ${wait} seconds before asking for another code.`);
  }
  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');
  d.prepare(
    `INSERT INTO customer_otps(email,purpose,code_hash,expires_at,attempts,created_at) VALUES(?,?,?,?,0,?)
     ON CONFLICT(email,purpose) DO UPDATE SET code_hash=excluded.code_hash, expires_at=excluded.expires_at, attempts=0, created_at=excluded.created_at`
  ).run(email, purpose, sha(`${email}:${code}`), Date.now() + OTP_TTL, Date.now());

  const key = getConfig('RESEND_API_KEY');
  const from = getConfig('MAIL_FROM');
  if (key && from) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `Your Jivadaya verification code: ${code}`,
        text: `Hare Krishna ${name || ''},\n\nYour Jivadaya verification code is ${code}.\nIt is valid for 10 minutes. If you did not ask for it, you can ignore this email.\n\n— Jivadaya, ISKCON Pune NVCC`,
        html: `<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #f0dcc4;border-radius:14px"><p>Hare Krishna ${escapeHtml(name || '')},</p><p>Your Jivadaya verification code is:</p><p style="font-size:34px;letter-spacing:8px;font-weight:700;color:#c2570c;margin:18px 0">${code}</p><p style="color:#666">It is valid for 10 minutes. If you did not ask for it, you can ignore this email.</p><p style="color:#999;font-size:13px">Jivadaya · ISKCON Pune NVCC</p></div>`,
      }),
    });
    if (!res.ok) {
      console.error('[mail] Resend error', res.status, await res.text().catch(() => ''));
      throw new HttpError(502, 'We could not send the verification email. Please try again in a moment.');
    }
    return {};
  }
  if (process.env.NODE_ENV !== 'production') {
    console.log(`\n[dev mail] verification code for ${email}: ${code}\n`);
    return { devCode: code };
  }
  throw new HttpError(503, 'Email service is not set up yet (RESEND_API_KEY / MAIL_FROM missing). Please contact the site owner.');
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));

export function verifyEmailCode(email: string, code: string, purpose = 'signup') {
  const d = db();
  const row = d.prepare('SELECT * FROM customer_otps WHERE email=? AND purpose=?').get(email, purpose);
  if (!row) throw new HttpError(400, 'No code was requested for this email. Please ask for a new code.');
  if (row.expires_at < Date.now()) throw new HttpError(400, 'This code has expired. Please ask for a new one.');
  if (row.attempts >= OTP_MAX_ATTEMPTS) throw new HttpError(429, 'Too many wrong attempts. Please ask for a new code.');
  const ok = crypto.timingSafeEqual(Buffer.from(row.code_hash), Buffer.from(sha(`${email}:${String(code).trim()}`)));
  if (!ok) {
    d.prepare('UPDATE customer_otps SET attempts = attempts + 1 WHERE email=? AND purpose=?').run(email, purpose);
    throw new HttpError(400, 'That code is not correct.');
  }
  d.prepare('DELETE FROM customer_otps WHERE email=? AND purpose=?').run(email, purpose);
}

export function markVerified(email: string) {
  db().prepare('UPDATE customers SET verified = 1 WHERE email = ?').run(email);
}

/* ---------------- sessions ---------------- */

export async function startCustomerSession(customerId: string) {
  const token = crypto.randomBytes(32).toString('hex');
  const d = db();
  d.prepare('DELETE FROM customer_sessions WHERE expires_at < ?').run(Date.now());
  d.prepare('INSERT INTO customer_sessions(token_hash, customer_id, expires_at, created_at) VALUES(?,?,?,?)').run(
    sha(token),
    customerId,
    Date.now() + SESSION_DAYS * 24 * 3600 * 1000,
    now()
  );
  d.prepare('UPDATE customers SET last_login=? WHERE id=?').run(now(), customerId);
  (await cookies()).set(CUSTOMER_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 3600,
  });
}

export async function endCustomerSession() {
  const store = await cookies();
  const token = store.get(CUSTOMER_COOKIE)?.value;
  if (token) db().prepare('DELETE FROM customer_sessions WHERE token_hash = ?').run(sha(token));
  store.delete(CUSTOMER_COOKIE);
}

export async function currentCustomer(): Promise<Customer | null> {
  const token = (await cookies()).get(CUSTOMER_COOKIE)?.value;
  if (!token) return null;
  const row = db()
    .prepare(
      `SELECT c.*, s.expires_at FROM customer_sessions s JOIN customers c ON c.id = s.customer_id WHERE s.token_hash = ?`
    )
    .get(sha(token));
  if (!row || row.expires_at < Date.now() || !row.verified) return null;
  return rowToCustomer(row);
}

export const toCustomer = rowToCustomer;
