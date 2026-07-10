import { useMemo } from 'react';

import { useDebouncedValue } from '@/hooks/useDebouncedValue';

import { useEventFilters } from '../store/useEventFilters';
import type { EventItem } from '../types';
import { applyFilters, extractCities, extractTypes } from '../utils/filters';
import { computeStats } from '../utils/stats';

import { useEvents } from './useEvents';

const EMPTY: EventItem[] = [];

/**
 * Single source for the Explore screen: fetches events, then applies the
 * current filters/sort (search debounced) and derives stats + city options.
 * All derivations are memoized so the FlashList only re-renders when needed.
 */
export function useFilteredEvents() {
  const query = useEvents();
  const search = useEventFilters((s) => s.search);
  const cityId = useEventFilters((s) => s.cityId);
  const typeName = useEventFilters((s) => s.typeName);
  const statuses = useEventFilters((s) => s.statuses);
  const sort = useEventFilters((s) => s.sort);

  // Debounce the text query so typing doesn't re-filter on every keystroke.
  const debouncedSearch = useDebouncedValue(search, 250);

  const allEvents = query.data ?? EMPTY;

  const cities = useMemo(() => extractCities(allEvents), [allEvents]);
  const types = useMemo(() => extractTypes(allEvents), [allEvents]);

  // Stats reflect the chosen city (not search/status) — a stable "glance".
  const statsSource = useMemo(
    () => (cityId == null ? allEvents : allEvents.filter((e) => e.zone.city.id === cityId)),
    [allEvents, cityId],
  );
  const stats = useMemo(() => computeStats(statsSource), [statsSource]);

  const events = useMemo(
    () => applyFilters(allEvents, { search: debouncedSearch, cityId, typeName, statuses, sort }),
    [allEvents, debouncedSearch, cityId, typeName, statuses, sort],
  );

  return {
    events,
    cities,
    types,
    stats,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}
