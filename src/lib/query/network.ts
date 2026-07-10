import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager } from '@tanstack/react-query';
import { AppState, type AppStateStatus } from 'react-native';

/**
 * Wire TanStack Query's connectivity + focus signals to React Native.
 * Imported for its side effects (see queryClient.ts). Doing this means:
 *  - queries don't fire while offline and refetch automatically on reconnect;
 *  - mutations pause while offline and resume when connectivity returns.
 */
onlineManager.setEventListener((setOnline) =>
  NetInfo.addEventListener((state) => {
    setOnline(Boolean(state.isConnected) && state.isInternetReachable !== false);
  }),
);

// Treat app foreground as "focus" so refetchOnWindowFocus works on native.
AppState.addEventListener('change', (status: AppStateStatus) => {
  focusManager.setFocused(status === 'active');
});
