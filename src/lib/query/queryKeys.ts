/**
 * Single source of truth for TanStack Query keys.
 * Always derive keys from here so invalidation stays consistent.
 */
export const queryKeys = {
  events: {
    all: ['events'] as const,
    list: () => [...queryKeys.events.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.events.all, 'detail', id] as const,
  },
} as const;
