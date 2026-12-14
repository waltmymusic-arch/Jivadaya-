import { audit, clientIp, requireUser } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { createRecord, getConfig, listRecords } from '@/server/store';

export const GET = handler(async (req: Request, ctx: { params: Promise<{ collection: string }> }) => {
  const { collection } = await ctx.params;
  const cfg = getConfig(collection);
  await requireUser(req, cfg.perm, 'read');
  const url = new URL(req.url);
  const result = listRecords(collection, {
    q: url.searchParams.get('q') || undefined,
    status: url.searchParams.get('status') || undefined,
    filter: url.searchParams.get('filter') || undefined,
    page: Number(url.searchParams.get('page')) || 1,
    pageSize: Number(url.searchParams.get('pageSize')) || 25,
  });
  return json(result);
});

export const POST = handler(async (req: Request, ctx: { params: Promise<{ collection: string }> }) => {
  const { collection } = await ctx.params;
  const cfg = getConfig(collection);
  const user = await requireUser(req, cfg.perm, 'write');
  const record = createRecord(collection, await readJson(req));
  audit(user, 'create', { collection, recordId: record.id, summary: String(record[cfg.titleField] ?? ''), ip: clientIp(req) });
  return json(record, 201);
});
