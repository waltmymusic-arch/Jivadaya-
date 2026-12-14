import { audit, clientIp, requireUser, HttpError } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { deleteRecords, duplicateRecord, getConfig, reorder, setStatus } from '@/server/store';

/** Bulk and special actions: delete, status, reorder, duplicate. */
export const POST = handler(async (req: Request, ctx: { params: Promise<{ collection: string }> }) => {
  const { collection } = await ctx.params;
  const cfg = getConfig(collection);
  const user = await requireUser(req, cfg.perm, 'write');
  const body = await readJson<{ action?: string; ids?: string[]; status?: string }>(req);
  const ids = Array.isArray(body.ids) ? body.ids.map(String).slice(0, 500) : [];
  const ip = clientIp(req);

  switch (body.action) {
    case 'delete': {
      if (!ids.length) throw new HttpError(400, 'Nothing selected.');
      const n = deleteRecords(collection, ids);
      audit(user, 'bulk_delete', { collection, summary: `${n} ${cfg.label.toLowerCase()} deleted`, ip });
      return json({ ok: true, changed: n });
    }
    case 'status': {
      if (!ids.length) throw new HttpError(400, 'Nothing selected.');
      const n = setStatus(collection, ids, String(body.status));
      audit(user, 'bulk_status', { collection, summary: `${n} set to ${body.status}`, ip });
      return json({ ok: true, changed: n });
    }
    case 'reorder': {
      reorder(collection, ids);
      audit(user, 'reorder', { collection, summary: 'Order changed', ip });
      return json({ ok: true });
    }
    case 'duplicate': {
      if (ids.length !== 1) throw new HttpError(400, 'Pick one record to duplicate.');
      const copy = duplicateRecord(collection, ids[0]);
      audit(user, 'create', { collection, recordId: copy.id, summary: `Duplicated ${ids[0]}`, ip });
      return json(copy, 201);
    }
    default:
      throw new HttpError(400, 'Unknown action.');
  }
});
