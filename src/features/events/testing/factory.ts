import type { EventItem, EventStatus, Zone } from '../types';

let seq = 0;

export function makeZone(name: string, cityId: number, cityName: string, country = 'France'): Zone {
  return {
    id: cityId * 100,
    name,
    city: { id: cityId, name: cityName, country: { id: cityId, name: country } },
  };
}

/** Deterministic-ish EventItem builder for tests. */
export function makeEvent(overrides: Partial<EventItem> = {}): EventItem {
  seq += 1;
  return {
    id: overrides.id ?? `evt_${seq}`,
    type: overrides.type ?? 'Dinner',
    date: overrides.date ?? '2025-12-30T19:00:00Z',
    booked: overrides.booked ?? 20,
    capacity: overrides.capacity ?? 40,
    status: (overrides.status ?? 'upcoming') as EventStatus,
    zone: overrides.zone ?? makeZone('Marais', 1, 'Paris'),
  };
}
