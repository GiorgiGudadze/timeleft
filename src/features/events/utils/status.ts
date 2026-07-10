import { EVENT_STATUSES, type EventStatus, type KnownEventStatus } from '../types';

export function isKnownStatus(status: string): status is KnownEventStatus {
  return (EVENT_STATUSES as readonly string[]).includes(status);
}

export const STATUS_LABELS: Record<KnownEventStatus, string> = {
  upcoming: 'Upcoming',
  live: 'Live',
  past: 'Past',
};

/** Human label for any status, including unknown ones (title-cased fallback). */
export function statusLabel(status: EventStatus): string {
  if (isKnownStatus(status)) return STATUS_LABELS[status];
  return status.length ? status[0].toUpperCase() + status.slice(1) : status;
}
