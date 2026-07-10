import type { EventItem } from '../types';

export interface Availability {
  booked: number;
  capacity: number;
  /** Fill fraction clamped to 0..1. */
  ratio: number;
  /** Rounded fill percentage 0..100. */
  percent: number;
  spotsLeft: number;
  isFull: boolean;
}

/** Derives availability from booked/capacity, guarding against bad data. */
export function getAvailability(event: EventItem): Availability {
  const capacity = Math.max(0, event.capacity);
  const booked = Math.max(0, Math.min(event.booked, capacity || event.booked));
  const ratio = capacity > 0 ? Math.min(1, booked / capacity) : 0;
  return {
    booked,
    capacity,
    ratio,
    percent: Math.round(ratio * 100),
    spotsLeft: Math.max(0, capacity - booked),
    isFull: capacity > 0 && booked >= capacity,
  };
}
