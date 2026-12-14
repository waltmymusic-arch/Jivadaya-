import { EventItem } from '../types';
import { EVENTS_DATA } from '../data/events';
import { getRemote } from './siteContent';

const EVENTS_STORAGE_KEY = 'jivadaya_events_v1';
export const EVENTS_CHANGED_EVENT = 'jivadaya_events_changed';

/**
 * Retrieves the current catalog of events.
 * Falls back to EVENTS_DATA if no custom events are stored in localStorage.
 */
export function getStoredEvents(): EventItem[] {
  if (typeof window === 'undefined') {
    return EVENTS_DATA;
  }

  const remote = getRemote<EventItem>('events');
  if (remote) return remote;

  try {
    const raw = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) {
      return EVENTS_DATA;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error('Failed to parse events from localStorage:', err);
  }
  return EVENTS_DATA;
}

/**
 * Saves events to localStorage and broadcasts update event.
 */
export function persistEvents(events: EventItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));
    window.dispatchEvent(new CustomEvent(EVENTS_CHANGED_EVENT, { detail: events }));
  } catch (err) {
    console.error('Failed to persist events to localStorage:', err);
  }
}

/**
 * Adds a new event to storage.
 */
export function addEvent(newEvent: EventItem): EventItem[] {
  const current = getStoredEvents();
  const updated = [newEvent, ...current];
  persistEvents(updated);
  return updated;
}

/**
 * Updates an existing event by ID.
 */
export function updateEvent(updatedEvent: EventItem): EventItem[] {
  const current = getStoredEvents();
  const index = current.findIndex((e) => e.id === updatedEvent.id);
  let updated: EventItem[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = updatedEvent;
  } else {
    updated = [updatedEvent, ...current];
  }
  persistEvents(updated);
  return updated;
}

/**
 * Deletes an event by ID.
 */
export function deleteEvent(id: string): EventItem[] {
  const current = getStoredEvents();
  const updated = current.filter((e) => e.id !== id);
  persistEvents(updated);
  return updated;
}

/**
 * Resets events to factory default EVENTS_DATA.
 */
export function resetEventsToDefault(): EventItem[] {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(EVENTS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(EVENTS_CHANGED_EVENT, { detail: EVENTS_DATA }));
  }
  return EVENTS_DATA;
}
