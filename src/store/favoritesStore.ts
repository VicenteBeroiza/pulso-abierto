import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CryptoId } from '../types/crypto';

interface FavoritesState {
  favoriteIds: CryptoId[];
  toggleFavorite: (id: CryptoId) => void;
  hasFavorite: (id: CryptoId) => boolean;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteIds: [],

      toggleFavorite: (id) =>
        set((state) => {
          const alreadyExists = state.favoriteIds.includes(id);
          return {
            favoriteIds: alreadyExists
              ? state.favoriteIds.filter((item) => item !== id)
              : [...state.favoriteIds, id],
          };
        }),

      hasFavorite: (id) => get().favoriteIds.includes(id),
    }),
    {
      name: 'pulso-abierto-favorites',
      partialize: (state) => ({
        favoriteIds: state.favoriteIds,
      }),
    }
  )
);