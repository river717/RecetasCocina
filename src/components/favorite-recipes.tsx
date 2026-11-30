"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { RecipeCard } from "@/components/recipe-card";
import { readFavorites } from "@/lib/favorites";
import type { Recipe } from "@/types/recipe";

export function FavoriteRecipes() {
  const [items, setItems] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const sync = () => fetch("/api/recetas", { signal: controller.signal }).then((response) => response.json() as Promise<Recipe[]>).then((all) => setItems(all.filter((recipe) => readFavorites().includes(recipe.id)))).catch(() => setItems([])).finally(() => setLoading(false));
    sync();
    window.addEventListener("favorites-change", sync);
    return () => { controller.abort(); window.removeEventListener("favorites-change", sync); };
  }, []);

  if (loading) return <div className="loading-grid" role="status" aria-label="Cargando favoritos">{[1, 2].map((n) => <div className="skeleton-card" key={n}><div /><span /><span /></div>)}</div>;
  if (!items.length) return <div className="empty-state"><span>♡</span><h3>Tu colección empieza aquí</h3><p>Guarda las recetas que te gusten y las encontrarás en este espacio.</p><Link className="primary-button" href="/recetas">Explorar recetas ↗</Link></div>;
  return <div className="recipe-grid">{items.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>;
}
