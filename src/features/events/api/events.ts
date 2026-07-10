import { getJson } from '@/lib/api';

import type { EventItem } from '../types';

const EVENTS_PATH = '/events.json';

/**
 * Fetch all events. `signal` is forwarded from TanStack Query so an in-flight
 * request is cancelled when the query is unmounted or refetched.
 */
export function fetchEvents(signal?: AbortSignal): Promise<EventItem[]> {
  return getJson<EventItem[]>(EVENTS_PATH, { signal });
}
