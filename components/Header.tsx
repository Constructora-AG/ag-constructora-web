"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, waLink } from "@/lib/site";
import s from "./Header.module.css";

const NAV = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/simulador", label: "Simulador" },
  { href: "/comparar", label: "Comparar" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  const path = usePathname();
  // El menú queda abierto solo en la ruta donde se abrió: al navegar se cierra solo.
  const [abiertoEn, setAbiertoEn] = useState<string | null>(null);
  const abierto = abiertoEn === path;
  const setAbierto = (fn: (v: boolean) => boolean) => setAbiertoEn(fn(abierto) ? path : null);
  const [scrolled, setScrolled] = useState(false);
  const [oscuro, setOscuro] = useState(false);

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      // Sobre secciones marcadas como oscuras (fotos, video) el encabezado se vuelve transparente.
      const bajo = document.elementFromPoint(window.innerWidth / 2, 72);
      setOscuro(!!bajo?.closest('[data-tono="oscuro"]'));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [path]);

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? "hidden" : "";
  }, [abierto]);

  return (
    <header className={`${s.header} ${scrolled ? s.scrolled : ""}`} data-oscuro={oscuro && !abierto}>
      <div className={s.bar}>
        <Link href="/" className={s.logo} aria-label="AG Constructora, inicio">
          <Image src="/img/ag-logo.png" alt="" width={84} height={57} priority className={s.logoOsc} />
          <Image src="/img/ag-logo-claro.png" alt="" width={84} height={57} className={s.logoClaro} />
        </Link>

        <nav className={s.nav} aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={s.link} aria-current={path.startsWith(n.href) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className={s.acciones}>
          <a href={SITE.portalClientes} className={s.portal} target="_blank" rel="noopener">
            Portal clientes
          </a>
          <a href={waLink()} className="btn btn--verde" target="_blank" rel="noopener">
            Agendar visita
          </a>
          <button
            className={s.burger}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
          >
            <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
            <span aria-hidden className={s.burgerLines} data-open={abierto} />
          </button>
        </div>
      </div>

      <div id="menu-movil" className={s.movil} data-open={abierto} hidden={!abierto}>
        <nav aria-label="Menú móvil">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={s.movilLink}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className={s.movilPie}>
          <a href={waLink()} className="btn btn--verde" target="_blank" rel="noopener">
            Agendar visita por WhatsApp
          </a>
          <a href={SITE.portalClientes} className="btn btn--linea" target="_blank" rel="noopener">
            Portal clientes
          </a>
          <a href={`tel:${SITE.telefonos[0].replace(/\s/g, "")}`} className="mono">
            Llamar {SITE.telefonos[0]}
          </a>
        </div>
      </div>
    </header>
  );
}
