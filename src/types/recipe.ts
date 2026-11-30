export type Recipe = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  time: number;
  servings: number;
  difficulty: "Fácil" | "Media";
  rating: number;
  image: string;
  accent: string;
  ingredients: string[];
  steps: string[];
};
