import { useMutation } from '@tanstack/react-query';

import { queryClient } from '@/lib/query';

import { useFavorites } from '../store/useFavorites';

interface FavoriteVars {
  id: string;
  favorite: boolean;
}

const syncFavorite = (_vars: FavoriteVars) =>
  new Promise<void>((resolve) => setTimeout(resolve, 400));

// Registered so a mutation persisted while offline can resume after a restart.
queryClient.setMutationDefaults(['favorite'], { mutationFn: syncFavorite });

/**
 * Optimistic favorite toggle. The heart flips instantly (onMutate updates the
 * store), rolls back on error, and — while offline — pauses and resumes on
 * reconnect via onlineManager.
 */
export function useToggleFavorite() {
  return useMutation<void, Error, FavoriteVars, { prev: boolean }>({
    mutationKey: ['favorite'],
    mutationFn: syncFavorite,
    onMutate: ({ id, favorite }) => {
      const prev = useFavorites.getState().isFavorite(id);
      useFavorites.getState().setFavorite(id, favorite);
      return { prev };
    },
    onError: (_error, { id }, context) => {
      if (context) useFavorites.getState().setFavorite(id, context.prev);
    },
  });
}
