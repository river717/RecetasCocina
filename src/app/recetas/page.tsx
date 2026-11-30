import type { Metadata } from "next";
import { RecipeExplorer } from "@/components/recipe-explorer";

export const metadata: Metadata = { title: "Todas las recetas" };

export default async function RecipesPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria = "Todo" } = await searchParams;
  return <><header className="page-intro"><span className="eyebrow"><span className="eyebrow-line" /> ALGO RICO TE ESPERA</span><h1>Recetas para <em>disfrutar.</em></h1><p>Ideas sencillas y sabrosas para cada día. Encuentra algo nuevo para cocinar y compartir.</p></header><div className="page-content"><RecipeExplorer initialCategory={categoria} title="Todas las recetas" description="Explora, busca y guarda tus favoritas." /></div></>;
}
