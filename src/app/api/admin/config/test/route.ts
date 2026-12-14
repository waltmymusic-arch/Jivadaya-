import { HttpError, requireOwner } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { getConfig } from '@/server/appconfig';

/** "Send test email": proves the Resend key and sender address work, by emailing the signed-in owner. */
export const POST = handler(async (req: Request) => {
  const user = await requireOwner(req);
  const { service } = await readJson<{ service?: string }>(req);
  if (service !== 'email') throw new HttpError(400, 'Unknown test.');
  const key = getConfig('RESEND_API_KEY');
  const from = getConfig('MAIL_FROM');
  if (!key || !from) throw new HttpError(400, 'Save both the Resend API key and the "Send emails from" address first.');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [user.email],
      subject: 'Jivadaya test email',
      text: 'This is a test email from Admin > Configuration. Your email setup works.',
    }),
  });
  if (!res.ok) {
    let msg = '';
    try {
      msg = (await res.json())?.message || '';
    } catch {}
    throw new HttpError(400, `Resend refused it (${res.status}). ${msg}`.trim());
  }
  return json({ ok: true, sentTo: user.email });
});
