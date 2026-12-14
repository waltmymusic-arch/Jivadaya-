import { clientIp, HttpError, throttleCheck, throttleFail, throttleClear } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { checkPassword, createOrUpdateUnverified, currentCustomer, endCustomerSession, findByEmail, isEmail, markVerified, normEmail, sendEmailCode, startCustomerSession, toCustomer, verifyEmailCode } from '@/server/customers';
export const POST = handler(async (req: Request) => {
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  const code = String(b.code ?? '').replace(/\s/g, '');
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, 'Enter the 6-digit code from the email.');
  const row = findByEmail(email);
  if (!row) throw new HttpError(404, 'No sign-up found for this email.');
  verifyEmailCode(email, code);
  markVerified(email);
  await startCustomerSession(row.id);
  return json({ ok: true, customer: toCustomer({ ...row, verified: 1 }) });
});