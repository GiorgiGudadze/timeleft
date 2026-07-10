import { useMemo } from 'react';

import { useEvents } from './useEvents';

/** Looks an event up from the cached list — no separate detail endpoint exists. */
export function useEventById(id: string | undefined) {
  const query = useEvents();
  const event = useMemo(
    () => (id ? query.data?.find((e) => e.id === id) : undefined),
    [query.data, id],
  );

  return {
    event,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
