import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { ColorSchemeName } from '@/constants/theme';
import { zustandMMKVStorage } from '@/lib/storage';

interface ThemeState {
  mode: ColorSchemeName;
  setMode: (mode: ColorSchemeName) => void;
  toggle: () => void;
}

/** Dark is the default on first launch; the user's choice is persisted after that. */
const initialMode: ColorSchemeName = 'dark';

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: initialMode,
      setMode: (mode) => set({ mode }),
      toggle: () => set({ mode: get().mode === 'dark' ? 'light' : 'dark' }),
    }),
    {
      name: 'theme',
      storage: createJSONStorage(() => zustandMMKVStorage),
    },
  ),
);
