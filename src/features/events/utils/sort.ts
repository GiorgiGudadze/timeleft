import type { EventItem } from '../types';

import { getAvailability } from './availability';

export type SortKey = 'soonest' | 'latest' | 'availability' | 'fullness';

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'soonest', label: 'Soonest' },
  { key: 'latest', label: 'Latest' },
  { key: 'availability', label: 'Most available' },
  { key: 'fullness', label: 'Almost full' },
];

type Comparator = (a: EventItem, b: EventItem) => number;

const isPast = (e: EventItem) => e.status === 'past';

// ISO-8601 UTC strings of identical format sort chronologically as text.
// "Soonest": live/upcoming first (nearest date first), past events last
// (most-recent past first) — a discovery list shouldn't lead with old events.
const bySoonest: Comparator = (a, b) => {
  const ap = isPast(a);
  const bp = isPast(b);
  if (ap !== bp) return ap ? 1 : -1;
  return ap ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
};
const byLatest: Comparator = (a, b) => b.date.localeCompare(a.date);
const byMostAvailable: Comparator = (a, b) =>
  getAvailability(b).spotsLeft - getAvailability(a).spotsLeft;
const byAlmostFull: Comparator = (a, b) => getAvailability(b).ratio - getAvailability(a).ratio;

const COMPARATORS: Record<SortKey, Comparator> = {
  soonest: bySoonest,
  latest: byLatest,
  availability: byMostAvailable,
  fullness: byAlmostFull,
};

/** Returns a new sorted array (never mutates the input). */
export function sortEvents(events: EventItem[], sort: SortKey): EventItem[] {
  return [...events].sort(COMPARATORS[sort]);
}
