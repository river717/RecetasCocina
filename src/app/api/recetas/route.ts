import { NextResponse } from "next/server";
import { recipes } from "@/data/recipes";

export function GET() {
  return NextResponse.json(recipes, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
  });
}
