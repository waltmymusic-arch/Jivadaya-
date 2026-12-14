import fs from 'node:fs';
import path from 'node:path';
import { uploadsDir } from '@/server/db';

const MIME: Record<string, string> = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
  mp3: 'audio/mpeg',
  mp4: 'video/mp4',
};

/** Public, read-only: serves files uploaded through the admin media library. */
export async function GET(_req: Request, ctx: { params: Promise<{ name: string }> }) {
  const { name } = await ctx.params;
  const m = /^([a-f0-9]{16})\.(jpg|png|webp|gif|pdf|mp3|mp4)$/.exec(name);
  if (!m) return new Response('Not found', { status: 404 });
  try {
    const data = fs.readFileSync(path.join(uploadsDir(), name));
    return new Response(data, {
      headers: {
        'Content-Type': MIME[m[2]],
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
