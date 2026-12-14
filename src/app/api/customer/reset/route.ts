import { HttpError, hashPassword } from '@/server/auth';
import { db } from '@/server/db';
import { handler, json, readJson } from '@/server/http';
import { findByEmail, isEmail, normEmail, startCustomerSession, toCustomer, verifyEmailCode } from '@/server/customers';

/** Step 2 of "forgot password": the emailed code + a new password. Signs the customer in afterwards. */
export const POST = handler(async (req: Request) => {
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  const code = String(b.code ?? '').replace(/\s/g, '');
  const password = String(b.password ?? '');
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, 'Enter the 6-digit code from the email.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');
  const row = findByEmail(email);
  if (!row || !row.verified) throw new HttpError(400, 'That code is not correct.');
  verifyEmailCode(email, code, 'reset');
  db().prepare('UPDATE customers SET password_hash = ? WHERE id = ?').run(hashPassword(password), row.id);
  // Anyone logged in with the old password is signed out everywhere
  db().prepare('DELETE FROM customer_sessions WHERE customer_id = ?').run(row.id);
  await startCustomerSession(row.id);
  return json({ ok: true, customer: toCustomer(row) });
});