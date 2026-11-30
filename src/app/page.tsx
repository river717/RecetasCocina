import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Heart, Leaf, Sparkles } from "lucide-react";
import { RecipeExplorer } from "@/components/recipe-explorer";

export default function Home() {
  return <>
    <section className="home-hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> COCINAR TAMBIÉN ES DISFRUTAR</span>
        <h1>La mesa sabe<br />mejor <em>en casa.</em></h1>
        <p>Recetas sencillas, ingredientes de temporada y un poquito de inspiración para compartir algo rico todos los días.</p>
        <div className="hero-actions"><Link className="primary-button" href="/recetas">Explorar recetas <ArrowRight size={15} /></Link><Link className="text-action" href="/categorias">Ver categorías ↗</Link></div>
        <div className="hero-note"><span className="hero-note-icon"><Heart size={14} /></span> Hecho con calma, servido con cariño</div>
      </div>
      <div className="hero-visual">
        <Image src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90" alt="Sopa casera recién servida con hierbas frescas" fill priority sizes="(max-width: 680px) 100vw, 50vw" />
        <div className="hero-image-overlay" />
        <div className="hero-photo-caption"><span>El favorito de la semana</span><strong>Sopa de tomate asado</strong></div>
        <span className="hero-photo-count">01 / 06</span>
        <div className="hero-stamp">buenos<br />ingredientes<br /><span>✳</span></div>
      </div>
    </section>
    <div className="home-strip"><div className="strip-inner"><span><Leaf size={14} /> Ingredientes de temporada</span><span><Clock3 size={14} /> Recetas para todos los días</span><span><Sparkles size={14} /> Hechas para compartir</span></div></div>
    <div className="home-content"><RecipeExplorer title="Un poco de inspiración" description="Recetas sencillas para hacer espacio a algo rico." /></div>
    <section id="nosotros" className="about-band"><span className="eyebrow"><span className="eyebrow-line" /> NUESTRA MESA</span><p>Creemos que los mejores momentos<br />empiezan con <em>algo hecho en casa.</em></p><Link href="/categorias">Encuentra tu próxima receta <ArrowRight size={14} /></Link></section>
  </>;
}
