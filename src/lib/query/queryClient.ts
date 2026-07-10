import { QueryClient } from '@tanstack/react-query';

// Side-effect import: connects onlineManager/focusManager to NetInfo + AppState.
import './network';

const FIVE_MINUTES = 1000 * 60 * 5;
/** Kept long so the persisted cache survives restarts (must be >= persister maxAge). */
const TWENTY_FOUR_HOURS = 1000 * 60 * 60 * 24;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: FIVE_MINUTES,
      gcTime: TWENTY_FOUR_HOURS,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

export const PERSIST_MAX_AGE = TWENTY_FOUR_HOURS;
