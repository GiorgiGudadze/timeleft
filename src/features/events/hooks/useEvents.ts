import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib/query';

import { fetchEvents } from '../api';

/** Fetches the full events list. Server state — cached & persisted via Query. */
export function useEvents() {
  return useQuery({
    queryKey: queryKeys.events.list(),
    queryFn: ({ signal }) => fetchEvents(signal),
  });
}
