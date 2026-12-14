import { clientIp, HttpError, throttleCheck, throttleFail, throttleClear } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { checkPassword, createOrUpdateUnverified, currentCustomer, endCustomerSession, findByEmail, isEmail, markVerified, normEmail, sendEmailCode, startCustomerSession, toCustomer, verifyEmailCode } from '@/server/customers';
const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

function phoneDigits(raw: string) {
  let d = raw.replace(/[\s-]/g, '').replace(/^\+/, '');
  if (d.startsWith('91') && d.length === 12) d = d.slice(2);
  else if (d.startsWith('0') && d.length === 11) d = d.slice(1);
  return d;
}

export const POST = handler(async (req: Request) => {
  const ip = clientIp(req);
  if (!throttleCheck(`reg:${ip}`)) throw new HttpError(429, 'Too many attempts. Please try again later.');
  throttleFail(`reg:${ip}`);
  const b = await readJson<Record<string, unknown>>(req);
  const email = normEmail(b.email);
  const name = clip(b.name, 120);
  const phone = phoneDigits(clip(b.phone, 40));
  const password = String(b.password ?? '');
  if (!isEmail(email)) throw new HttpError(400, 'Please enter a valid email address.');
  if (name.length < 2) throw new HttpError(400, 'Please enter your full name.');
  if (!/^[6-9]\d{9}$/.test(phone)) throw new HttpError(400, 'Please enter a valid 10-digit mobile number.');
  if (password.length < 6) throw new HttpError(400, 'Password must be at least 6 characters.');
  const address = {
    streetAddress: clip(b.streetAddress, 300),
    city: clip(b.city, 100),
    state: clip(b.state, 100),
    zipCode: clip(b.zipCode, 12),
    country: clip(b.country, 80) || 'India',
  };
  createOrUpdateUnverified({ name, email, phone, password, address });
  const sent = await sendEmailCode(email, name);
  return json({ ok: true, needsVerification: true, email, ...sent });
});