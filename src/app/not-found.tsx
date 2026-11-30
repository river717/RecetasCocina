import Link from "next/link";

export default function NotFound() {
  return <div className="not-found"><span className="eyebrow"><span className="eyebrow-line" /> UN PEQUEÑO DESVÍO</span><h1>Esta receta se nos escapó.</h1><p>Puede que ya no esté aquí, pero siempre hay algo rico por descubrir.</p><Link className="primary-button" href="/recetas">Volver a las recetas ↗</Link></div>;
}
