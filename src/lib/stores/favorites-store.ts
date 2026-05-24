import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoriteItem {
  id: string;
  type: "match" | "team" | "player";
  addedAt: string;
}

interface FavoritesState {
  items: FavoriteItem[];
  addFavorite: (id: string, type: FavoriteItem["type"]) => void;
  removeFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  getByType: (type: FavoriteItem["type"]) => FavoriteItem[];
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      items: [],
      addFavorite: (id, type) =>
        set((state) => {
          if (state.items.some((i) => i.id === id)) return state;
          return {
            items: [...state.items, { id, type, addedAt: new Date().toISOString() }],
          };
        }),
      removeFavorite: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      isFavorite: (id) => get().items.some((i) => i.id === id),
      getByType: (type) => get().items.filter((i) => i.type === type),
    }),
    { name: "wc2026-favorites" }
  )
);
