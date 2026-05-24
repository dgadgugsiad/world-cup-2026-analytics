"use client";

import { useFavoritesStore } from "@/lib/stores/favorites-store";

export function useFavorites() {
  const { items, addFavorite, removeFavorite, isFavorite, getByType } = useFavoritesStore();

  const toggleFavorite = (id: string, type: "match" | "team" | "player") => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id, type);
    }
  };

  return { items, addFavorite, removeFavorite, isFavorite, toggleFavorite, getByType };
}
