import type { Recipe } from "@/types/recipe";

export const recipes: Recipe[] = [
  {
    id: "1", slug: "tostadas-de-aguacate", title: "Tostadas de aguacate",
    description: "Pan crujiente, aguacate cremoso y un toque de limón para empezar bonito el día.",
    category: "Desayuno", time: 15, servings: 2, difficulty: "Fácil", rating: 4.9,
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85", accent: "#e6c98a",
    ingredients: ["2 rebanadas de pan de masa madre", "1 aguacate maduro", "½ limón", "2 huevos", "Hojuelas de chile y sal"],
    steps: ["Tuesta el pan hasta que quede dorado por fuera.", "Machaca el aguacate con limón y una pizca de sal.", "Prepara los huevos a tu gusto y colócalos sobre el pan.", "Termina con chile, pimienta y un hilo de aceite de oliva."],
  },
  {
    id: "2", slug: "pasta-cremosa-al-limon", title: "Pasta cremosa al limón",
    description: "Una pasta sedosa con parmesano fresco, limón y pimienta recién molida.",
    category: "Almuerzo", time: 25, servings: 3, difficulty: "Fácil", rating: 4.8,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85", accent: "#d5c9a0",
    ingredients: ["300 g de linguine", "1 limón amarillo", "¾ taza de parmesano", "3 cucharadas de mantequilla", "Pimienta negra y albahaca"],
    steps: ["Cuece la pasta en agua con sal y reserva una taza del agua.", "Derrite la mantequilla con ralladura de limón y pimienta.", "Mezcla la pasta con parmesano y agua de cocción hasta crear una salsa brillante.", "Sirve con más queso, albahaca y unas gotas de limón."],
  },
  {
    id: "3", slug: "ensalada-verde-de-temporada", title: "Ensalada verde de temporada",
    description: "Hojas frescas, pera madura y nueces tostadas con una vinagreta suave.",
    category: "Ensaladas", time: 20, servings: 2, difficulty: "Fácil", rating: 4.7,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85", accent: "#b5bc91",
    ingredients: ["4 tazas de hojas verdes", "1 pera madura", "⅓ taza de nueces", "60 g de queso de cabra", "2 cucharadas de aceite de oliva", "1 cucharada de miel"],
    steps: ["Tuesta las nueces en una sartén durante 3 minutos.", "Bate aceite de oliva, miel, vinagre y una pizca de sal.", "Corta la pera en láminas finas y desmenuza el queso.", "Combina todo justo antes de servir para mantener las hojas frescas."],
  },
  {
    id: "4", slug: "sopa-de-tomate-asado", title: "Sopa de tomate asado",
    description: "Tomates dulces al horno, albahaca aromática y un poquito de crema.",
    category: "Cena", time: 40, servings: 4, difficulty: "Fácil", rating: 4.9,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85", accent: "#c87b62",
    ingredients: ["900 g de tomates maduros", "1 cebolla morada", "4 dientes de ajo", "2 tazas de caldo vegetal", "½ taza de albahaca", "Crema para servir"],
    steps: ["Hornea tomates, cebolla y ajo con aceite a 200 °C por 30 minutos.", "Pasa las verduras a una olla y añade el caldo.", "Licúa hasta lograr una textura aterciopelada.", "Ajusta la sal y sirve con albahaca fresca y crema."],
  },
  {
    id: "5", slug: "hotcakes-de-avena", title: "Hotcakes de avena",
    description: "Esponjosos, naturalmente dulces y listos en menos de media hora.",
    category: "Desayuno", time: 20, servings: 2, difficulty: "Fácil", rating: 4.8,
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=85", accent: "#d0ab76",
    ingredients: ["1 taza de avena", "1 plátano maduro", "1 huevo", "½ taza de leche", "1 cucharadita de polvo para hornear", "Fruta y miel"],
    steps: ["Licúa avena, plátano, huevo, leche y polvo para hornear.", "Deja reposar la mezcla por 5 minutos.", "Cocina porciones pequeñas en una sartén ligeramente engrasada.", "Voltea cuando aparezcan burbujas y sirve con fruta."],
  },
  {
    id: "6", slug: "tacos-de-coliflor", title: "Tacos de coliflor especiada",
    description: "Coliflor dorada, crema de limón y tortillas calientes para compartir.",
    category: "Cena", time: 35, servings: 4, difficulty: "Media", rating: 4.6,
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=1200&q=85", accent: "#cc9b61",
    ingredients: ["1 coliflor mediana", "8 tortillas de maíz", "1 cucharada de paprika", "½ taza de yogur natural", "1 limón", "Cilantro y col morada"],
    steps: ["Corta la coliflor en floretes pequeños y mézclalos con aceite y paprika.", "Hornea a 220 °C por 20 minutos, hasta que se doren.", "Mezcla yogur con limón y una pizca de sal.", "Sirve sobre tortillas calientes con col, crema y cilantro."],
  },
];

export const categories = ["Todo", "Desayuno", "Almuerzo", "Cena", "Ensaladas"];

export function getRecipe(slug: string) {
  return recipes.find((recipe) => recipe.slug === slug);
}
