import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Recipe } from "@/types/recipe";
import { FavoriteButton } from "@/components/favorite-button";

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image-wrap" style={{ backgroundColor: recipe.accent }}>
        <Link href={`/recetas/${recipe.slug}`} className="image-link" aria-label={`Ver receta ${recipe.title}`}>
          <Image src={recipe.image} alt={recipe.title} fill sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw" className="recipe-image" />
        </Link>
        <span className="category-pill">{recipe.category}</span>
        <FavoriteButton recipeId={recipe.id} />
      </div>
      <div className="recipe-card-body">
        <div className="recipe-card-meta"><span><Clock3 size={14} /> {recipe.time} min</span><span className="rating">★ {recipe.rating.toFixed(1)}</span></div>
        <Link className="recipe-card-title" href={`/recetas/${recipe.slug}`}>{recipe.title}<ArrowUpRight size={17} /></Link>
        <p>{recipe.description}</p>
      </div>
    </article>
  );
}
