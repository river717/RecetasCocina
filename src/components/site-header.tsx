"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, ChefHat, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/recetas", label: "Recetas" },
  { href: "/categorias", label: "Categorías" },
  { href: "/#nosotros", label: "Nuestra mesa" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="La Mesa, inicio">
          <span className="brand-mark"><ChefHat size={19} strokeWidth={1.8} /></span>
          <span>la mesa<span className="brand-period">.</span></span>
        </Link>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegación principal">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={pathname === link.href ? "active" : ""}>{link.label}</Link>
          ))}
          <Link href="/favoritos" className={`mobile-favorites ${pathname === "/favoritos" ? "active" : ""}`} onClick={() => setMenuOpen(false)}>Mis favoritos</Link>
        </nav>
        <Link href="/favoritos" className={`favorites-link ${pathname === "/favoritos" ? "active" : ""}`}><Bookmark size={17} /> <span>Mis favoritos</span></Link>
        <button className="menu-toggle" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
    </header>
  );
}
