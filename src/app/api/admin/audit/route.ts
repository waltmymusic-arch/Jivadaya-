import { db } from '@/server/db';
import { requireUser } from '@/server/auth';
import { handler, json } from '@/server/http';

export const GET = handler(async (req: Request) => {
  await requireUser(req, 'system', 'read');
  const url = new URL(req.url);
  const page = Math.max(1, Number(url.searchParams.get('page')) || 1);
  const pageSize = 40;
  const q = (url.searchParams.get('q') || '').trim();
  const where = q ? "WHERE (user_name LIKE ? ESCAPE '\\' OR action LIKE ? ESCAPE '\\' OR summary LIKE ? ESCAPE '\\' OR collection LIKE ? ESCAPE '\\')" : '';
  const like = `%${q.replace(/[\\%_]/g, (m) => '\\' + m)}%`;
  const args = q ? [like, like, like, like] : [];
  const d = db();
  const total = d.prepare(`SELECT COUNT(*) AS n FROM audit_log ${where}`).get(...args).n as number;
  const rows = d.prepare(`SELECT * FROM audit_log ${where} ORDER BY id DESC LIMIT ? OFFSET ?`).all(...args, pageSize, (page - 1) * pageSize);
  return json({ rows, total, page, pageSize });
});
