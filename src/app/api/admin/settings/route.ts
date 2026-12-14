import { audit, clientIp, requireUser } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { readSettings, writeSettings } from '@/server/store';

export const GET = handler(async (req: Request) => {
  await requireUser(req, 'system', 'read');
  return json(readSettings());
});

export const PUT = handler(async (req: Request) => {
  const user = await requireUser(req, 'system', 'write');
  const body = await readJson<{ section: string; values: Record<string, unknown> }>(req);
  writeSettings(String(body.section), body.values || {});
  audit(user, 'settings', { collection: 'settings', recordId: String(body.section), summary: `${body.section} settings saved`, ip: clientIp(req) });
  return json(readSettings());
});
