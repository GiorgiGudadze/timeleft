import { onlineManager } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

/** Subscribes to TanStack Query's onlineManager (fed by NetInfo). */
export function useOnlineStatus(): boolean {
  return useSyncExternalStore(
    (onChange) => onlineManager.subscribe(onChange),
    () => onlineManager.isOnline(),
    () => true,
  );
}
