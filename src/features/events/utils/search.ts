import type { EventItem } from '../types';

import { normalize } from './normalize';

/** The searchable text for an event: type, zone, city, country. */
export function eventHaystack(event: EventItem): string {
  return normalize(
    [event.type, event.zone.name, event.zone.city.name, event.zone.city.country.name].join(' '),
  );
}

/**
 * Filter events by a free-text query. AND semantics: every whitespace-separated
 * token must appear somewhere in the event's searchable text. Empty query is a
 * pass-through. Normalization makes it accent- and case-insensitive.
 */
export function searchEvents(events: EventItem[], query: string): EventItem[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return events;
  return events.filter((event) => {
    const haystack = eventHaystack(event);
    return tokens.every((token) => haystack.includes(token));
  });
}
