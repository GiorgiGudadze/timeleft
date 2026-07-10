import type { EventItem, KnownEventStatus } from '../types';

import { isKnownStatus } from './status';

export interface EventStats {
  total: number;
  byStatus: Record<KnownEventStatus, number>;
  /** Count of events whose status is not one of the known values. */
  other: number;
}

/** High-level counts for the stats header. Single pass over the list. */
export function computeStats(events: EventItem[]): EventStats {
  const byStatus: Record<KnownEventStatus, number> = { upcoming: 0, live: 0, past: 0 };
  let other = 0;

  for (const event of events) {
    if (isKnownStatus(event.status)) {
      byStatus[event.status] += 1;
    } else {
      other += 1;
    }
  }

  return { total: events.length, byStatus, other };
}
