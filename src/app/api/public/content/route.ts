import { handler } from '@/server/http';
import { db } from '@/server/db';
import { readSettings, ensureCategories } from '@/server/store';
import { NextResponse } from 'next/server';

/**
 * Read-only feed for the public website: published records of each content collection, plus the
 * public settings. A collection with no published records is simply left out, so the website keeps
 * showing the content that is built into it.
 */

export const dynamic = 'force-dynamic';

const KEYS = ['categories', 'books', 'events', 'news', 'team', 'testimonials', 'courses', 'positions', 'faqs', 'services', 'offerings', 'bookings'] as const;

const PALETTE = ['#7a3b1d', '#1f4d3a', '#3a3f7a', '#7a1f4d', '#4d3a1f', '#1f5f7a'];

/** Soft beige tile used when a record has no picture, so no <img> is ever rendered with an empty source. */
const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><rect width='600' height='600' fill='#f3eadb'/><circle cx='300' cy='300' r='90' fill='#e6d6bb'/></svg>"
  );

/** Defaults win over empty values (null, '' or []), so a half-filled record can never crash a page. */
function fill(defaults: Record<string, any>, rest: Record<string, any>) {
  const out: Record<string, any> = { ...rest };
  for (const [k, v] of Object.entries(defaults)) {
    const cur = out[k];
    if (cur === undefined || cur === null || cur === '' || (Array.isArray(v) && Array.isArray(cur) && cur.length === 0 && v.length > 0)) out[k] = v;
  }
  return out;
}

function shape(key: string, row: Record<string, any>, i: number) {
  const { status, position, created_at, updated_at, ...rest } = row;
  if (key === 'books') {
    if (!rest.coverImage) delete rest.coverImage; // books fall back to their cover colour
    return fill(
      {
        coverColor: PALETTE[i % PALETTE.length],
        category: 'Philosophy',
        price: 0,
        rating: 0,
        reviewsCount: 0,
        pages: 0,
        language: 'English',
        isbn: '',
        description: '',
        summary: '',
        excerpt: [],
        tags: [],
        images: rest.coverImage ? [rest.coverImage] : [],
        author: 'Jivadaya',
      },
      rest
    );
  }
  if (key === 'events')
    return fill({ time: '', location: '', city: '', country: '', speaker: '', description: '', capacity: 0, registeredCount: 0, type: 'Gathering', date: '' }, rest);
  if (key === 'news')
    return fill({ category: 'News', date: created_at?.slice(0, 10) || '', readTime: '3 min read', author: 'Jivadaya', summary: '', content: [], image: PLACEHOLDER, tags: [] }, rest);
  if (key === 'team')
    return fill({ roleCategory: 'Volunteers & Coordinators', location: '', yearsOfService: '', bio: '', keyContributions: [], quote: '', image: PLACEHOLDER }, rest);
  if (key === 'courses') return fill({ subtitle: '', level: '', duration: '', category: 'Gita Study', enrolled: 0, rating: 0, image: PLACEHOLDER, description: '', syllabus: [], instructor: '' }, rest);
  if (key === 'offerings') return fill({ tag: '', desc: '', points: [], img: PLACEHOLDER, icon: 'Sparkles', cta: 'Learn more', target: 'bookings' }, rest);
  if (key === 'bookings') return fill({ role: '', tags: '', type: 'Sankirtan', description: '', image: [], bgMediaUrl: PLACEHOLDER, mediaType: 'image', isSelectedProject: true, href: '' }, rest);
  if (key === 'positions') return fill({ department: 'General', location: '', description: '', skills: [], openPositions: 1, type: 'Volunteer' }, rest);
  return rest;
}

export const GET = handler(async () => {
  ensureCategories();
  const d = db();
  const out: Record<string, any[]> = {};
  for (const key of KEYS) {
    const live = key === 'positions' ? 'open' : 'published';
    const rows = d
      .prepare('SELECT * FROM records WHERE collection = ? AND (status = ? OR status IS NULL) ORDER BY position ASC, created_at ASC')
      .all(key, live);
    if (!rows.length) continue;
    out[key] = rows.map((r: any, i: number) => {
      let data: Record<string, any> = {};
      try {
        data = JSON.parse(r.data);
      } catch {}
      return shape(key, { ...data, id: r.id, status: r.status, position: r.position, created_at: r.created_at, updated_at: r.updated_at }, i);
    });
  }

  const s = readSettings();
  const settings = { organization: s.organization, contact: s.contact, social: s.social, donations: { donateUrl: s.donations?.donateUrl, upiId: s.donations?.upiId } };

  const res = NextResponse.json({ content: out, settings });
  res.headers.set('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=120');
  return res;
});
