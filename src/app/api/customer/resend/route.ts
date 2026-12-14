import { clientIp, HttpError, throttleCheck, throttleFail, throttleClear } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { checkPassword, createOrUpdateUnverified, currentCustomer, endCustomerSession, findByEmail, isEmail, markVerified, normEmail, sendEmailCode, startCustomerSession, toCustomer, verifyEmailCode } from '@/server/customers';
export const POST = handler(async (req: Request) => {
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  const row = findByEmail(email);
  // Same answer whether or not the email exists, so this can't be used to find out who has an account.
  if (!row || row.verified) return json({ ok: true });
  const sent = await sendEmailCode(email, row.name);
  return json({ ok: true, ...sent });
});