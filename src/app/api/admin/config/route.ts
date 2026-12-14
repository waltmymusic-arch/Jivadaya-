import { audit, clientIp, HttpError, requireOwner } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { CONFIG_GROUPS, configStatus, saveConfig } from '@/server/appconfig';

/** Admin > Configuration. Owner only. Secret values are never sent back: only a masked preview. */

export const GET = handler(async (req: Request) => {
  await requireOwner(req);
  return json({ groups: CONFIG_GROUPS, status: configStatus() });
});

export const PUT = handler(async (req: Request) => {
  const user = await requireOwner(req);
  const body = await readJson<{ values?: Record<string, unknown>; clear?: string[] }>(req);
  let changed: string[] = [];
  try {
    changed = saveConfig(body.values || {}, Array.isArray(body.clear) ? body.clear.map(String) : [], user.email);
  } catch (e: any) {
    throw new HttpError(400, e.message || 'Could not save.');
  }
  audit(user, 'configuration', { collection: 'configuration', summary: changed.length ? `Updated: ${changed.join(', ')}` : 'No changes', ip: clientIp(req) });
  return json({ groups: CONFIG_GROUPS, status: configStatus(), changed });
});
