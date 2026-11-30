import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, recipes } from "@/data/recipes";

export const metadata: Metadata = { title: "Categorías" };

const categoryImages: Record<string, string> = {
  Desayuno: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80",
  Almuerzo: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80",
  Cena: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=700&q=80",
  Ensaladas: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80",
};

export default function CategoriesPage() {
  const items = categories.slice(1);
  return <><header className="page-intro"><span className="eyebrow"><span className="eyebrow-line" /> ENCUENTRA TU MOMENTO</span><h1>¿Qué se te <em>antoja?</em></h1><p>Desde un desayuno sin prisa hasta una cena para compartir. Elige una categoría y encuentra tu siguiente receta.</p></header><div className="category-shortcuts">{items.map((category) => <a href={`#${category.toLowerCase()}`} key={category} className="category-tile" style={{ backgroundImage: `url('${categoryImages[category]}')` }}><span>{category}</span><small>{recipes.filter((recipe) => recipe.category === category).length} recetas ↗</small></a>)}</div><div className="page-content category-sections">{items.map((category) => <section id={category.toLowerCase()} className="category-row" key={category}><div><span className="eyebrow"><span className="eyebrow-line" /> PARA CADA MOMENTO</span><h2>{category}</h2><p>{category === "Desayuno" ? "Empieza el día a tu ritmo." : category === "Almuerzo" ? "Una pausa rica en medio del día." : category === "Cena" ? "Algo calentito para cerrar el día." : "Frescura y color en cada plato."}</p><Link href={`/recetas?categoria=${encodeURIComponent(category)}`}>Ver todas <ArrowUpRight size={14} /></Link></div><div className="category-mini-grid">{recipes.filter((recipe) => recipe.category === category).map((recipe) => <Link href={`/recetas/${recipe.slug}`} className="category-mini-card" key={recipe.id}><div><Image src={recipe.image} alt="" fill sizes="250px" /></div><span>{recipe.title}<ArrowUpRight size={14} /></span></Link>)}</div></section>)}</div></>;
}
