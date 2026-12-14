import { clientIp, HttpError, throttleCheck, throttleFail, throttleClear } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { checkPassword, createOrUpdateUnverified, currentCustomer, endCustomerSession, findByEmail, isEmail, markVerified, normEmail, sendEmailCode, startCustomerSession, toCustomer, verifyEmailCode } from '@/server/customers';
export const POST = handler(async (req: Request) => {
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  const password = String(b.password ?? '');
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  if (!password) throw new HttpError(400, 'Please enter your password.');
  const key = `cust:${email}:${clientIp(req)}`;
  if (!throttleCheck(key)) throw new HttpError(429, 'Too many failed attempts. Please wait 15 minutes and try again.');
  const row = findByEmail(email);
  if (!row || !checkPassword(row, password)) {
    throttleFail(key);
    throw new HttpError(401, 'Email or password is not correct.');
  }
  throttleClear(key);
  if (!row.verified) {
    const sent = await sendEmailCode(email, row.name);
    return json({ ok: true, needsVerification: true, email, ...sent });
  }
  await startCustomerSession(row.id);
  return json({ ok: true, customer: toCustomer(row) });
});