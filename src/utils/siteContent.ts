'use client';

import { useEffect, useState } from 'react';

/**
 * Content that the admin console manages. The website always ships with built-in data, so a missing
 * or empty response just keeps showing that. Remote content is fetched once, after the page is idle.
 */

export interface SiteSettings {
  organization: Record<string, any>;
  contact: Record<string, any>;
  social: Record<string, any>;
  donations: Record<string, any>;
}

const CHANGED = 'jivadaya_site_content_changed';
// the older per-collection events, so components that already listen keep working
const LEGACY_EVENTS: Record<string, string> = {
  books: 'jivadaya_books_changed',
  events: 'jivadaya_events_changed',
  news: 'jivadaya_news_changed',
};

let content: Record<string, any[]> = {};
let settings: Partial<SiteSettings> = {};
let started = false;

export function getRemote<T = any>(key: string): T[] | null {
  const list = content[key];
  return list && list.length ? (list as T[]) : null;
}

export function getSiteSettings(): Partial<SiteSettings> {
  return settings;
}

export function loadSiteContent() {
  if (started || typeof window === 'undefined') return;
  started = true;
  const run = async () => {
    try {
      const res = await fetch('/api/public/content', { cache: 'no-cache' });
      if (!res.ok) return;
      const data = await res.json();
      content = data.content || {};
      settings = data.settings || {};
      for (const key of Object.keys(content)) {
        const legacy = LEGACY_EVENTS[key];
        if (legacy) window.dispatchEvent(new CustomEvent(legacy, { detail: content[key] }));
      }
      window.dispatchEvent(new Event(CHANGED));
    } catch {
      // offline or the console is not set up: built-in content stays
    }
  };
  const ric = (window as any).requestIdleCallback as undefined | ((cb: () => void, o?: { timeout: number }) => void);
  if (ric) ric(run, { timeout: 3000 });
  else setTimeout(run, 1200);
}

function useChanged() {
  const [, bump] = useState(0);
  useEffect(() => {
    const on = () => bump((n) => n + 1);
    window.addEventListener(CHANGED, on);
    return () => window.removeEventListener(CHANGED, on);
  }, []);
}

/** Admin-managed list for `key`, or `fallback` (the built-in list) until/unless the admin has content. */
export function useContent<T>(key: string, fallback: T[]): T[] {
  useChanged();
  return (getRemote<T>(key) as T[] | null) ?? fallback;
}

/** Public settings (contact, social, donations) with a fallback for each missing value. */
export function useSiteSettings(): Partial<SiteSettings> {
  useChanged();
  return settings;
}
