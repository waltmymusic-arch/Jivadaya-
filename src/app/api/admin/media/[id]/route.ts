import fs from 'node:fs';
import path from 'node:path';
import { db, uploadsDir } from '@/server/db';
import { audit, clientIp, requireUser, HttpError } from '@/server/auth';
import { handler, json } from '@/server/http';

export const DELETE = handler(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireUser(req, 'content', 'write');
  const { id } = await ctx.params;
  const row = db().prepare('SELECT * FROM media WHERE id = ?').get(id);
  if (!row) throw new HttpError(404, 'File not found.');
  try {
    fs.unlinkSync(path.join(uploadsDir(), path.basename(row.filename)));
  } catch {}
  db().prepare('DELETE FROM media WHERE id = ?').run(id);
  audit(user, 'delete', { collection: 'media', recordId: id, summary: row.original_name, ip: clientIp(req) });
  return json({ ok: true });
});
