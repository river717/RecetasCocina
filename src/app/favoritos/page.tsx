import type { Metadata } from "next";
import { FavoriteRecipes } from "@/components/favorite-recipes";

export const metadata: Metadata = { title: "Mis favoritos" };

export default function FavoritesPage() {
  return <><header className="page-intro"><span className="eyebrow"><span className="eyebrow-line" /> TU COLECCIÓN PERSONAL</span><h1>Recetas que <em>guardaste.</em></h1><p>Una pequeña colección de cosas ricas que quieres volver a preparar.</p></header><div className="page-content"><FavoriteRecipes /></div></>;
}
