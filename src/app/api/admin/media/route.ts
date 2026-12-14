import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { db, now, uploadsDir } from '@/server/db';
import { audit, clientIp, requireUser, HttpError } from '@/server/auth';
import { handler, json } from '@/server/http';

const TYPES: Record<string, { ext: string; max: number; magic?: (b: Buffer) => boolean }> = {
  'image/jpeg': { ext: 'jpg', max: 10, magic: (b) => b[0] === 0xff && b[1] === 0xd8 },
  'image/png': { ext: 'png', max: 10, magic: (b) => b.subarray(1, 4).toString() === 'PNG' },
  'image/webp': { ext: 'webp', max: 10, magic: (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP' },
  'image/gif': { ext: 'gif', max: 10, magic: (b) => b.subarray(0, 3).toString() === 'GIF' },
  'application/pdf': { ext: 'pdf', max: 25, magic: (b) => b.subarray(0, 4).toString() === '%PDF' },
  'audio/mpeg': { ext: 'mp3', max: 25 },
  'video/mp4': { ext: 'mp4', max: 25 },
};

export const GET = handler(async (req: Request) => {
  await requireUser(req, 'content', 'read');
  const url = new URL(req.url);
  const q = (url.searchParams.get('q') || '').trim();
  const kind = url.searchParams.get('kind');
  const where: string[] = [];
  const args: unknown[] = [];
  if (q) {
    where.push("original_name LIKE ? ESCAPE '\\'");
    args.push(`%${q.replace(/[\\%_]/g, (m) => '\\' + m)}%`);
  }
  if (kind === 'image') where.push("mime LIKE 'image/%'");
  const rows = db()
    .prepare(`SELECT * FROM media ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 300`)
    .all(...args);
  return json({ items: rows });
});

export const POST = handler(async (req: Request) => {
  const user = await requireUser(req, 'content', 'write');
  const form = await req.formData();
  const files = form.getAll('files').filter((f): f is File => typeof f !== 'string');
  if (!files.length) throw new HttpError(400, 'Choose at least one file.');
  if (files.length > 12) throw new HttpError(400, 'Upload up to 12 files at a time.');

  const saved: any[] = [];
  for (const file of files) {
    const spec = TYPES[file.type];
    if (!spec) throw new HttpError(400, `"${file.name}" is not an allowed file type (images, PDF, MP3, MP4).`);
    if (file.size > spec.max * 1024 * 1024) throw new HttpError(400, `"${file.name}" is larger than ${spec.max} MB.`);
    const buf = Buffer.from(await file.arrayBuffer());
    if (spec.magic && !spec.magic(buf)) throw new HttpError(400, `"${file.name}" does not look like a real ${spec.ext.toUpperCase()} file.`);

    const filename = `${crypto.randomBytes(8).toString('hex')}.${spec.ext}`;
    fs.writeFileSync(path.join(uploadsDir(), filename), buf);
    const id = crypto.randomUUID();
    const row = {
      id,
      filename,
      original_name: path.basename(file.name).slice(0, 160),
      mime: file.type,
      size: buf.length,
      url: `/api/uploads/${filename}`,
      uploaded_by: user.name,
      created_at: now(),
    };
    db()
      .prepare('INSERT INTO media(id, filename, original_name, mime, size, url, uploaded_by, created_at) VALUES(?,?,?,?,?,?,?,?)')
      .run(row.id, row.filename, row.original_name, row.mime, row.size, row.url, row.uploaded_by, row.created_at);
    saved.push(row);
  }
  audit(user, 'upload', { collection: 'media', summary: `${saved.length} file(s): ${saved.map((s) => s.original_name).join(', ').slice(0, 160)}`, ip: clientIp(req) });
  return json({ items: saved }, 201);
});
