import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-display", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "La Mesa — Recetas para disfrutar", template: "%s | La Mesa" },
  description: "Recetas sencillas, ingredientes de temporada y momentos para compartir alrededor de la mesa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body className={`${dmSans.variable} ${playfair.variable}`}><SiteHeader /><main className="site-main">{children}</main><SiteFooter /></body></html>;
}
