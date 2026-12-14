import { audit, clientIp, requireUser } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { deleteRecords, getConfig, getRecord, updateRecord } from '@/server/store';

type Ctx = { params: Promise<{ collection: string; id: string }> };

export const GET = handler(async (req: Request, ctx: Ctx) => {
  const { collection, id } = await ctx.params;
  const cfg = getConfig(collection);
  await requireUser(req, cfg.perm, 'read');
  return json(getRecord(collection, id));
});

export const PUT = handler(async (req: Request, ctx: Ctx) => {
  const { collection, id } = await ctx.params;
  const cfg = getConfig(collection);
  const user = await requireUser(req, cfg.perm, 'write');
  const before = getRecord(collection, id);
  const record = updateRecord(collection, id, await readJson(req));
  const statusNote = before.status !== record.status ? ` (status: ${before.status} → ${record.status})` : '';
  audit(user, 'update', { collection, recordId: id, summary: `${String(record[cfg.titleField] ?? id)}${statusNote}`, ip: clientIp(req) });
  return json(record);
});

export const DELETE = handler(async (req: Request, ctx: Ctx) => {
  const { collection, id } = await ctx.params;
  const cfg = getConfig(collection);
  const user = await requireUser(req, cfg.perm, 'write');
  const before = getRecord(collection, id);
  deleteRecords(collection, [id]);
  audit(user, 'delete', { collection, recordId: id, summary: String(before[cfg.titleField] ?? id), ip: clientIp(req) });
  return json({ ok: true });
});
