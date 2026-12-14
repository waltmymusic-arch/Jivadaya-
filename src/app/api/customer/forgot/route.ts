import { clientIp, HttpError, throttleCheck, throttleFail } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { findByEmail, isEmail, normEmail, sendEmailCode } from '@/server/customers';

/** Step 1 of "forgot password": email a 6-digit code. Always answers the same, so it can't reveal who has an account. */
export const POST = handler(async (req: Request) => {
  const ip = clientIp(req);
  if (!throttleCheck(`forgot:${ip}`)) throw new HttpError(429, 'Too many requests. Please try again later.');
  throttleFail(`forgot:${ip}`);
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  const row = findByEmail(email);
  if (!row || !row.verified) return json({ ok: true });
  const sent = await sendEmailCode(email, row.name, 'reset');
  return json({ ok: true, ...sent });
});