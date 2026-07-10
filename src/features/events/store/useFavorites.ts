import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandMMKVStorage } from '@/lib/storage';

interface FavoritesState {
  /** id → true. Object map keeps membership checks O(1) and JSON-serializable. */
  ids: Record<string, boolean>;
  toggle: (id: string) => void;
  /** Set an explicit value — used for optimistic updates and rollback. */
  setFavorite: (id: string, value: boolean) => void;
  isFavorite: (id: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      ids: {},
      toggle: (id) => {
        const ids = { ...get().ids };
        if (ids[id]) {
          delete ids[id];
        } else {
          ids[id] = true;
        }
        set({ ids });
      },
      setFavorite: (id, value) => {
        const ids = { ...get().ids };
        if (value) {
          ids[id] = true;
        } else {
          delete ids[id];
        }
        set({ ids });
      },
      isFavorite: (id) => !!get().ids[id],
    }),
    {
      name: 'event-favorites',
      storage: createJSONStorage(() => zustandMMKVStorage),
    },
  ),
);
