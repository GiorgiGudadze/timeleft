import type { PersistedClient, Persister } from '@tanstack/react-query-persist-client';
import { createMMKV } from 'react-native-mmkv';

/** Dedicated MMKV instance for the persisted query cache (v4 Nitro factory API). */
const storage = createMMKV({ id: 'timeleft-query-cache' });

const CACHE_KEY = 'tanstack-query-cache';

/**
 * Synchronous MMKV-backed persister for {@link PersistQueryClientProvider}.
 * MMKV's API is sync (JSI), so no promises are needed.
 */
export const mmkvPersister: Persister = {
  persistClient: (client: PersistedClient) => {
    storage.set(CACHE_KEY, JSON.stringify(client));
  },
  restoreClient: () => {
    const cached = storage.getString(CACHE_KEY);
    return cached ? (JSON.parse(cached) as PersistedClient) : undefined;
  },
  removeClient: () => {
    storage.remove(CACHE_KEY);
  },
};
