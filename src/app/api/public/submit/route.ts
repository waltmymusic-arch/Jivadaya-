import { clientIp, HttpError } from '@/server/auth';
import { db } from '@/server/db';
import { handler, json, readJson } from '@/server/http';
import { createFromSite } from '@/server/store';

/**
 * Receiver for the website forms (not wired into the pages yet).
 * POST { type, name, email, phone, subject, message, ...anything else }
 *   type: contact | ticket | booking | seva | enrollment | rsvp | newsletter
 */

const TYPE_LABEL: Record<string, string> = {
  contact: 'Contact',
  ticket: 'Support ticket',
  booking: 'Booking',
  seva: 'Seva application',
  enrollment: 'Course enrollment',
  rsvp: 'Event RSVP',
  order: 'Book order',
};

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const t = Date.now();
  const list = (hits.get(ip) || []).filter((x) => t - x < 3600_000);
  list.push(t);
  hits.set(ip, list);
  return list.length > 12;
}

const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

export const POST = handler(async (req: Request) => {
  const ip = clientIp(req);
  if (limited(ip)) throw new HttpError(429, 'Too many submissions. Please try again later.');
  const body = await readJson<Record<string, unknown>>(req);
  if (body.website) return json({ ok: true }); // honeypot: bots fill this hidden field

  const type = String(body.type || '');
  const email = clip(body.email, 200).toLowerCase();

  if (type === 'newsletter') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
    const existing = db().prepare("SELECT id FROM records WHERE collection='subscribers' AND json_extract(data,'$.email') = ?").get(email);
    if (!existing) createFromSite('subscribers', { email, name: clip(body.name, 120), source: clip(body.source, 40) === 'Contact page' ? 'Contact page' : 'Footer' });
    return json({ ok: true });
  }

  if (type === 'review') {
    const feedback = clip(body.message, 3000);
    if (!feedback) throw new HttpError(400, 'Please write your review.');
    const rating = Math.min(5, Math.max(1, Math.round(Number(body.rating) || 5)));
    const rec = createFromSite('reviews', {
      book: clip(body.book, 200) || 'Unknown book',
      userName: clip(body.name, 120) || 'Anonymous reader',
      rating,
      tag: clip(body.tag, 60),
      feedback,
    });
    return json({ ok: true, reference: rec.id });
  }

  if (type === 'booking') {
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');
    const name = clip(body.name, 120);
    if (!name) throw new HttpError(400, 'Please enter your name.');
    const rec = createFromSite('bookings', {
      name,
      email,
      phone: clip(body.phone, 40),
      service: clip(body.service, 120) || 'Booking',
      preferredDate: clip(body.preferredDate, 40),
      preferredTime: clip(body.preferredTime, 40),
      vehicleType: clip(body.vehicleType, 80),
      vehicleNumber: clip(body.vehicleNumber || body.vehicleModel, 80),
      sthapanamMode: clip(body.sthapanamMode, 80),
      familyMembers: clip(body.familyMembers, 200),
      cityAddress: clip(body.cityAddress, 300),
      message: clip(body.message, 3000),
    });
    return json({ ok: true, reference: rec.ref });
  }

  const label = TYPE_LABEL[type];
  if (!label) throw new HttpError(400, 'Unknown form.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Enter a valid email address.');

  const known = new Set(['type', 'name', 'email', 'phone', 'subject', 'message', 'website']);
  const details = Object.entries(body)
    .filter(([k, v]) => !known.has(k) && v !== '' && v != null && typeof v !== 'object')
    .map(([k, v]) => `${k}: ${clip(v, 500)}`)
    .slice(0, 30)
    .join('\n');

  const rec = createFromSite('submissions', {
    type: label,
    name: clip(body.name, 120),
    email,
    phone: clip(body.phone, 40),
    subject: clip(body.subject, 200),
    message: clip(body.message, 5000),
    details,
  });
  return json({ ok: true, reference: rec.ref });
});
