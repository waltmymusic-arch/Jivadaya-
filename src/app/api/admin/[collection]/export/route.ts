import { audit, clientIp, requireUser } from '@/server/auth';
import { handler } from '@/server/http';
import { exportCsv, getConfig } from '@/server/store';

export const GET = handler(async (req: Request, ctx: { params: Promise<{ collection: string }> }) => {
  const { collection } = await ctx.params;
  const cfg = getConfig(collection);
  const user = await requireUser(req, cfg.perm, 'read');
  audit(user, 'export', { collection, summary: `${cfg.label} exported to CSV`, ip: clientIp(req) });
  return new Response(exportCsv(collection), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="jivadaya-${collection}-${new Date().toISOString().slice(0, 10)}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
});
