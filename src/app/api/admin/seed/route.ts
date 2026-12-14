import { audit, clientIp, requireOwnerOrAdmin } from '@/server/auth';
import { handler, json } from '@/server/http';
import { seedFromSite } from '@/server/store';

/** Copies the website's current built-in content (books, events, news, team, testimonials, services) into the database. Existing records are never overwritten. */
export const POST = handler(async (req: Request) => {
  const user = await requireOwnerOrAdmin(req);
  const result = await seedFromSite();
  const total = Object.values(result).reduce((n, r) => n + r.added, 0);
  audit(user, 'import', { summary: `Imported ${total} records from the current website content`, ip: clientIp(req) });
  return json({ ok: true, result });
});
