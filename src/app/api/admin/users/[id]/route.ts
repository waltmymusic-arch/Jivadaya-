import { db } from '@/server/db';
import { audit, clientIp, hashPassword, requireUser, validatePassword, verifyPassword, HttpError } from '@/server/auth';
import { handler, json, readJson } from '@/server/http';
import { ROLE_LABELS, type Role } from '@/admin/config';

type Ctx = { params: Promise<{ id: string }> };

function ownerCount() {
  return db().prepare("SELECT COUNT(*) AS n FROM admin_users WHERE role = 'owner' AND status = 'active'").get().n as number;
}

/** Owner edits anyone; everyone may change their own name and password. */
export const PUT = handler(async (req: Request, ctx: Ctx) => {
  const actor = await requireUser(req);
  const { id } = await ctx.params;
  const target = db().prepare('SELECT * FROM admin_users WHERE id = ?').get(id);
  if (!target) throw new HttpError(404, 'User not found.');
  const isSelf = actor.id === id;
  if (!isSelf && actor.role !== 'owner') throw new HttpError(403, 'Only the owner can edit other users.');

  const body = await readJson<{ name?: string; role?: string; status?: string; password?: string; currentPassword?: string }>(req);
  const sets: string[] = [];
  const args: unknown[] = [];

  if (body.name !== undefined) {
    const name = String(body.name).trim();
    if (!name) throw new HttpError(400, 'Name cannot be empty.');
    sets.push('name = ?');
    args.push(name);
  }
  if (body.role !== undefined && body.role !== target.role) {
    if (actor.role !== 'owner') throw new HttpError(403, 'Only the owner can change roles.');
    if (!(body.role in ROLE_LABELS)) throw new HttpError(400, 'Unknown role.');
    if (target.role === 'owner' && ownerCount() <= 1) throw new HttpError(400, 'There must always be one owner.');
    sets.push('role = ?');
    args.push(body.role as Role);
  }
  if (body.status !== undefined && body.status !== target.status) {
    if (actor.role !== 'owner') throw new HttpError(403, 'Only the owner can deactivate users.');
    if (!['active', 'inactive'].includes(body.status)) throw new HttpError(400, 'Unknown status.');
    if (isSelf) throw new HttpError(400, 'You cannot deactivate your own account.');
    sets.push('status = ?');
    args.push(body.status);
  }
  if (body.password) {
    if (isSelf && !verifyPassword(String(body.currentPassword || ''), target.password_hash)) {
      throw new HttpError(400, 'Your current password is not correct.');
    }
    const err = validatePassword(body.password);
    if (err) throw new HttpError(400, err);
    sets.push('password_hash = ?');
    args.push(hashPassword(body.password));
  }
  if (!sets.length) throw new HttpError(400, 'Nothing to change.');

  db().prepare(`UPDATE admin_users SET ${sets.join(', ')} WHERE id = ?`).run(...args, id);
  // someone else's password was reset or the account was switched off: sign them out everywhere
  if (!isSelf && (body.password || body.status === 'inactive')) db().prepare('DELETE FROM sessions WHERE user_id = ?').run(id);
  audit(actor, 'user_update', { collection: 'users', recordId: id, summary: `${target.name}: ${[body.name && 'name', body.role && 'role', body.status && 'status', body.password && 'password'].filter(Boolean).join(', ')}`, ip: clientIp(req) });
  const u = db().prepare('SELECT * FROM admin_users WHERE id = ?').get(id);
  return json({ id: u.id, name: u.name, email: u.email, role: u.role, status: u.status, created_at: u.created_at, last_login: u.last_login });
});

export const DELETE = handler(async (req: Request, ctx: Ctx) => {
  const actor = await requireUser(req);
  if (actor.role !== 'owner') throw new HttpError(403, 'Only the owner can remove users.');
  const { id } = await ctx.params;
  if (id === actor.id) throw new HttpError(400, 'You cannot remove your own account.');
  const target = db().prepare('SELECT * FROM admin_users WHERE id = ?').get(id);
  if (!target) throw new HttpError(404, 'User not found.');
  db().prepare('DELETE FROM admin_users WHERE id = ?').run(id);
  audit(actor, 'user_delete', { collection: 'users', recordId: id, summary: target.name, ip: clientIp(req) });
  return json({ ok: true });
});
