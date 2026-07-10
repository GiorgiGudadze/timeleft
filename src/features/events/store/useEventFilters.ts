import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandMMKVStorage } from '@/lib/storage';

import type { KnownEventStatus } from '../types';
import type { SortKey } from '../utils/sort';

interface FiltersState {
  search: string;
  cityId: number | null; // null = all cities
  typeName: string | null; // null = all types
  statuses: KnownEventStatus[]; // empty = all statuses
  sort: SortKey;

  setSearch: (search: string) => void;
  setCity: (cityId: number | null) => void;
  setType: (typeName: string | null) => void;
  toggleStatus: (status: KnownEventStatus) => void;
  clearStatuses: () => void;
  setSort: (sort: SortKey) => void;
  reset: () => void;
}

const INITIAL = {
  search: '',
  cityId: null as number | null,
  typeName: null as string | null,
  statuses: [] as KnownEventStatus[],
  sort: 'soonest' as SortKey,
};

export const useEventFilters = create<FiltersState>()(
  persist(
    (set, get) => ({
      ...INITIAL,
      setSearch: (search) => set({ search }),
      setCity: (cityId) => set({ cityId }),
      setType: (typeName) => set({ typeName }),
      toggleStatus: (status) => {
        const statuses = get().statuses;
        set({
          statuses: statuses.includes(status)
            ? statuses.filter((s) => s !== status)
            : [...statuses, status],
        });
      },
      clearStatuses: () => set({ statuses: [] }),
      setSort: (sort) => set({ sort }),
      reset: () => set(INITIAL),
    }),
    {
      name: 'event-filters',
      storage: createJSONStorage(() => zustandMMKVStorage),
      // Persist durable preferences, not the transient search text.
      partialize: (state) => ({
        cityId: state.cityId,
        typeName: state.typeName,
        statuses: state.statuses,
        sort: state.sort,
      }),
    },
  ),
);
