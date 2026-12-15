import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FavoriteStore {
  // Stored as an array (not a Set) so it can be saved to localStorage as JSON
  favoriteIds: string[];
  toggleFavorite: (productId: string) => void;
  clearFavorites: () => void;
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set) => ({
      favoriteIds: [],
      toggleFavorite: (productId) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(productId)
            ? state.favoriteIds.filter((id) => id !== productId)
            : [...state.favoriteIds, productId],
        })),
      clearFavorites: () => set({ favoriteIds: [] }),
    }),
    { name: 'favorites' },
  ),
);

export default { useFavoriteStore };
