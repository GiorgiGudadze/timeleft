/** Domain model for the events feature — mirrors the API payload exactly. */

export interface Country {
  id: number;
  name: string;
}

export interface City {
  id: number;
  name: string;
  country: Country;
}

export interface Zone {
  id: number;
  name: string;
  city: City;
}

/** Statuses we know about today. The API may add more — see {@link EventStatus}. */
export const EVENT_STATUSES = ['upcoming', 'live', 'past'] as const;
export type KnownEventStatus = (typeof EVENT_STATUSES)[number];

/**
 * Open union: keeps autocomplete for known statuses while tolerating unknown
 * values from the API. Narrow with `isKnownStatus` before relying on a value.
 */
export type EventStatus = KnownEventStatus | (string & {});

/** A single discoverable event. Named `EventItem` to avoid the DOM `Event` clash. */
export interface EventItem {
  id: string;
  type: string;
  date: string; // ISO-8601 UTC, e.g. "2025-12-16T19:00:00Z"
  zone: Zone;
  booked: number;
  capacity: number;
  status: EventStatus;
}
