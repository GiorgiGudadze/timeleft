import type { EventItem, KnownEventStatus } from '../types';

import { normalize } from './normalize';
import { searchEvents } from './search';
import { type SortKey, sortEvents } from './sort';

export interface EventFilterInput {
  search: string;
  cityId: number | null;
  typeName: string | null;
  statuses: KnownEventStatus[];
  sort: SortKey;
}

/**
 * Pure filter+sort pipeline (city → type → status → search → sort). Kept
 * side-effect free so it can be unit-tested and memoized in the hook layer.
 */
export function applyFilters(events: EventItem[], filters: EventFilterInput): EventItem[] {
  let result = events;

  if (filters.cityId != null) {
    result = result.filter((event) => event.zone.city.id === filters.cityId);
  }

  if (filters.typeName != null) {
    const wanted = normalize(filters.typeName);
    result = result.filter((event) => normalize(event.type) === wanted);
  }

  if (filters.statuses.length > 0) {
    const allowed = new Set<string>(filters.statuses);
    result = result.filter((event) => allowed.has(event.status));
  }

  result = searchEvents(result, filters.search);

  return sortEvents(result, filters.sort);
}

export interface CityOption {
  id: number;
  name: string;
  country: string;
}

/** Unique cities present in the dataset, alphabetized — feeds the city filter. */
export function extractCities(events: EventItem[]): CityOption[] {
  const byId = new Map<number, CityOption>();
  for (const event of events) {
    const city = event.zone.city;
    if (!byId.has(city.id)) {
      byId.set(city.id, { id: city.id, name: city.name, country: city.country.name });
    }
  }
  return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name));
}

/** Unique event types (original casing, deduped case-insensitively), alphabetized. */
export function extractTypes(events: EventItem[]): string[] {
  const byKey = new Map<string, string>();
  for (const event of events) {
    const key = normalize(event.type);
    if (key && !byKey.has(key)) byKey.set(key, event.type);
  }
  return [...byKey.values()].sort((a, b) => a.localeCompare(b));
}
