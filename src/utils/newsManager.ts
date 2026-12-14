import { NewsArticle } from '../types';
import { NEWS_DATA } from '../data/news';
import { getRemote } from './siteContent';

const NEWS_STORAGE_KEY = 'jivadaya_news_v1';
export const NEWS_CHANGED_EVENT = 'jivadaya_news_changed';

/**
 * Retrieves the current articles/blogs list.
 * Falls back to NEWS_DATA if no custom news are stored in localStorage.
 */
export function getStoredNews(): NewsArticle[] {
  if (typeof window === 'undefined') {
    return NEWS_DATA;
  }

  const remote = getRemote<NewsArticle>('news');
  if (remote) return remote;

  try {
    const raw = localStorage.getItem(NEWS_STORAGE_KEY);
    if (!raw) {
      return NEWS_DATA;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to parse news articles from localStorage:', err);
  }
  return NEWS_DATA;
}

/**
 * Saves articles to localStorage and broadcasts update event.
 */
export function persistNews(articles: NewsArticle[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(articles));
    window.dispatchEvent(new CustomEvent(NEWS_CHANGED_EVENT, { detail: articles }));
  } catch (err) {
    console.error('Failed to persist news articles to localStorage:', err);
  }
}

/**
 * Adds a new article.
 */
export function addArticle(newArticle: NewsArticle): NewsArticle[] {
  const current = getStoredNews();
  const updated = [newArticle, ...current];
  persistNews(updated);
  return updated;
}

/**
 * Updates an existing article by ID.
 */
export function updateArticle(updatedArticle: NewsArticle): NewsArticle[] {
  const current = getStoredNews();
  const index = current.findIndex((a) => a.id === updatedArticle.id);
  let updated: NewsArticle[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = updatedArticle;
  } else {
    updated = [updatedArticle, ...current];
  }
  persistNews(updated);
  return updated;
}

/**
 * Deletes an article by ID.
 */
export function deleteArticle(id: string): NewsArticle[] {
  const current = getStoredNews();
  const updated = current.filter((a) => a.id !== id);
  persistNews(updated);
  return updated;
}

/**
 * Resets articles to default NEWS_DATA.
 */
export function resetNewsToDefault(): NewsArticle[] {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(NEWS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(NEWS_CHANGED_EVENT, { detail: NEWS_DATA }));
  }
  return NEWS_DATA;
}
