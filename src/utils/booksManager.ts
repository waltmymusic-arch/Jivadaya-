import { Book } from '../types';
import { BOOKS_DATA } from '../data/books';
import { getRemote, useContent } from './siteContent';

const BOOKS_STORAGE_KEY = 'jivadaya_books_catalog_v1';
export const BOOKS_CHANGED_EVENT = 'jivadaya_books_changed';

/**
 * Retrieves the current catalog of books.
 * Falls back to BOOKS_DATA if no custom catalog is found in localStorage.
 */
export function getStoredBooks(): Book[] {
  if (typeof window === 'undefined') {
    return BOOKS_DATA;
  }

  const remote = getRemote<Book>('books');
  if (remote) return remote;

  try {
    const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (!raw) {
      return BOOKS_DATA;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to parse books catalog from localStorage:', err);
  }
  return BOOKS_DATA;
}

/**
 * Saves the full books array to localStorage and broadcasts the update.
 */
export function persistBooks(books: Book[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
    window.dispatchEvent(new CustomEvent(BOOKS_CHANGED_EVENT, { detail: books }));
  } catch (err) {
    console.error('Failed to persist books to localStorage:', err);
  }
}

/**
 * Adds a new book to the catalog.
 */
export function addBook(newBook: Book): Book[] {
  const current = getStoredBooks();
  const updated = [newBook, ...current];
  persistBooks(updated);
  return updated;
}

/**
 * Updates an existing book by its ID.
 */
export function updateBook(updatedBook: Book): Book[] {
  const current = getStoredBooks();
  const index = current.findIndex((b) => b.id === updatedBook.id);
  let updated: Book[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = updatedBook;
  } else {
    updated = [updatedBook, ...current];
  }
  persistBooks(updated);
  return updated;
}

/**
 * Deletes a book from the catalog by ID.
 */
export function deleteBook(id: string): Book[] {
  const current = getStoredBooks();
  const updated = current.filter((b) => b.id !== id);
  persistBooks(updated);
  return updated;
}

/**
 * Resets the catalog back to the default BOOKS_DATA.
 */
export function resetBooksToDefault(): Book[] {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(BOOKS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(BOOKS_CHANGED_EVENT, { detail: BOOKS_DATA }));
  }
  return BOOKS_DATA;
}

/** Live catalogue (admin-managed when available, built-in otherwise); re-renders when it loads. */
export function useBooks(): Book[] {
  return useContent<Book>('books', BOOKS_DATA);
}
