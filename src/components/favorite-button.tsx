"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";
import { readFavorites, saveFavorites } from "@/lib/favorites";

export function FavoriteButton({ recipeId }: { recipeId: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(readFavorites().includes(recipeId));
    sync();
    window.addEventListener("favorites-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("favorites-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, [recipeId]);

  function toggle() {
    const current = readFavorites();
    saveFavorites(saved ? current.filter((id) => id !== recipeId) : [...current, recipeId]);
    setSaved(!saved);
  }

  return <button className={`save-button ${saved ? "is-saved" : ""}`} onClick={toggle} aria-label={saved ? "Quitar de favoritos" : "Guardar en favoritos"} aria-pressed={saved}><Bookmark size={17} fill={saved ? "currentColor" : "none"} /></button>;
}
