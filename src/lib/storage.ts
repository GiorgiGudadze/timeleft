import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

/** App-level MMKV instance (separate from the query cache instance). */
export const appStorage = createMMKV({ id: 'timeleft-app' });

/** Adapter so Zustand's `persist` middleware can write to MMKV (sync JSI). */
export const zustandMMKVStorage: StateStorage = {
  getItem: (name) => appStorage.getString(name) ?? null,
  setItem: (name, value) => {
    appStorage.set(name, value);
  },
  removeItem: (name) => {
    appStorage.remove(name);
  },
};
