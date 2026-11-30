"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE, waLink } from "@/lib/site";
import s from "./Header.module.css";

const NAV = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/simulador", label: "Simulador" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/nosotros", label: "Nosotros" },
];

const MENU = [
  { href: "/", label: "Inicio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/simulador", label: "Simulador de subsidio y cuota" },
  { href: "/comparar", label: "Comparar proyectos" },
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
  const [solido, setSolido] = useState(false);
  const barra = useRef<HTMLElement>(null);

  // Encabezado transparente sobre la foto de cabecera; blanco al pasarla. Y la barra de progreso.
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    const on = () => {
      const limite = hero ? hero.offsetHeight - 110 : -1;
      setSolido(window.scrollY > limite);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      barra.current?.style.setProperty("--p", `${p * window.innerHeight * 0.82}px`);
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
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbiertoEn(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto]);

  return (
    <>
      <span className={s.progreso} aria-hidden><i ref={barra} /></span>
      <header className={`${s.nav} ${solido && !abierto ? s.solido : ""}`}>
        <div className={s.in}>
          <div className={s.cell}>
            <Link href="/" className={s.logo} aria-label="AG Constructora, inicio">
              <Image className={s.claro} src="/img/ag-logo-claro.png" alt="" width={68} height={46} priority />
              <Image className={s.oscuro} src="/img/ag-logo.png" alt="" width={68} height={46} priority />
            </Link>
          </div>

          <nav className={`${s.cell} ${s.links}`} aria-label="Principal">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <button
            className={`${s.cell} ${s.menu}`}
            aria-expanded={abierto}
            aria-controls="menu-sitio"
            onClick={() => setAbiertoEn(abierto ? null : path)}
          >
            <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
            <span aria-hidden className={s.lineas} data-open={abierto} />
          </button>

          <div className={`${s.cell} ${s.extra}`}>
            <a className={s.portal} href={SITE.portalClientes} target="_blank" rel="noopener">Portal clientes</a>
            <a className={s.cta} href={waLink()} target="_blank" rel="noopener">Agendar visita</a>
          </div>
        </div>
      </header>

      <div id="menu-sitio" className={s.panel} data-open={abierto} hidden={!abierto}>
        <div className={s.panelIn}>
          <nav aria-label="Menú del sitio" className={s.panelNav}>
            {MENU.map((n, i) => (
              <Link key={n.href} href={n.href} style={{ ["--i" as string]: i }} aria-current={path === n.href ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className={s.panelPie}>
            <p className="eyebrow">Sala de ventas</p>
            <p>{SITE.direccion}<br />{SITE.ciudad}</p>
            {SITE.telefonos.map((t) => (
              <a key={t} href={`tel:${t.replace(/\s/g, "")}`}>{t}</a>
            ))}
            <a className="btn btn--verde" href={waLink()} target="_blank" rel="noopener">Agendar visita por WhatsApp</a>
            <a className="link-cota" href={SITE.portalClientes} target="_blank" rel="noopener">Portal clientes</a>
          </div>
        </div>
      </div>
    </>
  );
}
