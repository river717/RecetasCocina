import Link from "next/link";
import { ChefHat, Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand footer-brand"><span className="brand-mark"><ChefHat size={18} /></span><span>la mesa<span className="brand-period">.</span></span></Link>
          <p>Un lugar para cocinar sin prisa,<br />comer rico y compartir más.</p>
        </div>
        <div className="footer-links"><span className="footer-label">Explora</span><Link href="/recetas">Todas las recetas</Link><Link href="/categorias">Categorías</Link><Link href="/favoritos">Mis favoritos</Link></div>
        <div className="footer-note"><span className="footer-label">Hecho para disfrutar</span><p>Recetas honestas e ingredientes<br />que cuentan su propia historia.</p><a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} La Mesa. Hecho con cariño.</span><span>Una receta a la vez <span aria-hidden="true">✳</span></span></div>
    </footer>
  );
}
