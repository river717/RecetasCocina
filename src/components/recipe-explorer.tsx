"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { RecipeCard } from "@/components/recipe-card";
import { categories } from "@/data/recipes";
import type { Recipe } from "@/types/recipe";

export function RecipeExplorer({ initialCategory = "Todo", title = "Un poco de inspiración", description = "Algo rico te está esperando." }: { initialCategory?: string; title?: string; description?: string }) {
  const [items, setItems] = useState<Recipe[]>([]);
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/recetas", { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("No se pudieron cargar las recetas"); return response.json(); })
      .then((data: Recipe[]) => { setItems(data); setError(false); })
      .catch((reason: unknown) => { if (reason instanceof Error && reason.name !== "AbortError") setError(true); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => items.filter((recipe) => (category === "Todo" || recipe.category === category) && `${recipe.title} ${recipe.description} ${recipe.category}`.toLowerCase().includes(search.toLowerCase().trim())), [items, category, search]);

  return (
    <section className="explorer">
      <div className="section-heading"><div><span className="eyebrow"><span className="eyebrow-line" /> PARA TODOS LOS DÍAS</span><h2>{title}</h2><p>{description}</p></div><span className="results-count">{items.length ? `${filtered.length} recetas` : ""}</span></div>
      <div className="explorer-tools">
        <div className="filter-tabs" aria-label="Filtrar por categoría">{categories.map((item) => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <label className="search-box"><Search size={17} /><input aria-label="Buscar recetas" placeholder="Buscar una receta..." value={search} onChange={(event) => setSearch(event.target.value)} /><SlidersHorizontal size={16} className="search-filter-icon" /></label>
      </div>
      {loading ? <div className="loading-grid" role="status" aria-label="Cargando recetas">{[1, 2, 3].map((n) => <div className="skeleton-card" key={n}><div /><span /><span /></div>)}</div>
        : error ? <div className="empty-state"><span>☁</span><h3>Las recetas no están disponibles ahora</h3><p>Revisa tu conexión e inténtalo de nuevo en un momento.</p><button className="text-action" onClick={() => window.location.reload()}>Volver a intentar ↗</button></div>
          : filtered.length ? <div className="recipe-grid">{filtered.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>
            : <div className="empty-state"><span>⌕</span><h3>No encontramos esa receta</h3><p>Prueba con otra búsqueda o elige una categoría distinta.</p><button className="text-action" onClick={() => { setSearch(""); setCategory("Todo"); }}>Ver todas las recetas ↗</button></div>}
    </section>
  );
}
