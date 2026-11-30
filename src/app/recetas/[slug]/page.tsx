import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, Clock3, Users } from "lucide-react";
import { FavoriteButton } from "@/components/favorite-button";
import { getRecipe, recipes } from "@/data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  return recipe ? { title: recipe.title, description: recipe.description } : { title: "Receta no encontrada" };
}

export default async function RecipeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  return <>
    <section className="recipe-detail-hero">
      <div className="detail-image"><Image src={recipe.image} alt={recipe.title} fill priority sizes="(max-width: 680px) 100vw, 50vw" /></div>
      <div className="detail-copy"><Link href="/recetas" className="back-link"><ArrowLeft size={14} /> Todas las recetas</Link><span className="eyebrow"><span className="eyebrow-line" /> {recipe.category.toUpperCase()}</span><h1>{recipe.title}</h1><p>{recipe.description}</p><div className="detail-meta"><span><Clock3 size={15} /> {recipe.time} minutos</span><span><Users size={15} /> {recipe.servings} porciones</span><span>★ {recipe.rating.toFixed(1)}</span></div><div className="detail-actions"><Link href="#preparacion" className="primary-button">Vamos a cocinar <span>↓</span></Link><FavoriteButton recipeId={recipe.id} /><span className="detail-save-label"><Bookmark size={13} /> Guardar</span></div></div>
    </section>
    <section className="recipe-body" id="preparacion"><div><span className="eyebrow"><span className="eyebrow-line" /> A LA MANO</span><h2>Ingredientes</h2><p className="servings-note">Para {recipe.servings} porciones</p><ul className="ingredient-list">{recipe.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul></div><div><span className="eyebrow"><span className="eyebrow-line" /> SIN PRISA</span><h2>Preparación</h2><ol className="steps-list">{recipe.steps.map((step, index) => <li key={index}>{step}</li>)}</ol></div></section>
  </>;
}
