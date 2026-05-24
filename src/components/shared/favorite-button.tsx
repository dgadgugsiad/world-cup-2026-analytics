"use client";

import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/hooks/use-favorites";
import { cn } from "@/lib/utils/cn";

interface FavoriteButtonProps {
  id: string;
  type: "match" | "team" | "player";
  className?: string;
}

export function FavoriteButton({ id, type, className }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(id);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id, type);
      }}
      className={cn(className)}
      aria-label={active ? "Remove from favorites" : "Add to favorites"}
    >
      <Star
        className={cn(
          "w-4 h-4 transition-all",
          active
            ? "fill-yellow-400 text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]"
            : "text-muted-foreground"
        )}
      />
    </Button>
  );
}
