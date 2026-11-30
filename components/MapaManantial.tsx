"use client";

import Image from "next/image";
import { useState } from "react";
import { proyecto, ESTADO_LABEL } from "@/lib/proyectos";
import { SITE } from "@/lib/site";
import { Flecha } from "./ui";
import s from "./MapaManantial.module.css";

const ZONAS = [
  { slug: "aqua", poly: "0,404 592,412 592,762 0,762" },
  { slug: "la-fontana", poly: "90,200 590,200 590,288 1330,288 1330,402 0,402 0,290" },
  { slug: "cascada-real", poly: "598,420 1600,408 1600,742 598,762" },
] as const;

const CERCA = [
  "C.C. Nuestro Atlántico",
  "Terminal Metropolitana de Transportes",
  "Estación de Transmetro Portal de Soledad",
  "Estadio Metropolitano",
  "Alcaldía de Soledad",
  "Aeropuerto Ernesto Cortissoz",
];

/** Foto aérea del macroproyecto: cada conjunto se marca en la foto y su ficha cambia al lado. */
export default function MapaManantial({ inicial = "aqua" }: { inicial?: string }) {
  const [sel, setSel] = useState<string>(ZONAS.some((z) => z.slug === inicial) ? inicial : "aqua");
  const p = proyecto(sel)!;
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.direccion}, ${SITE.ciudad}`)}`;

  return (
    <div data-reveal>
      <div className="tabs" role="tablist" aria-label="Conjuntos de Reservas del Manantial">
        {ZONAS.map((z) => (
          <button key={z.slug} role="tab" aria-selected={sel === z.slug} onClick={() => setSel(z.slug)}>{proyecto(z.slug)!.corto}</button>
        ))}
      </div>
      <div className={s.foto}>
        <Image src="/img/hv/manantial-aereo.webp" alt="Vista aérea de Reservas del Manantial con AQUA, La Fontana y Cascada Real" fill sizes="(max-width: 1440px) 100vw, 1300px" />
        <svg viewBox="0 0 1600 796" preserveAspectRatio="xMidYMid slice" className={s.capa}>
          {ZONAS.map((z) => (
            <polygon
              key={z.slug}
              points={z.poly}
              className={s.zona}
              data-on={sel === z.slug}
              tabIndex={0}
              role="button"
              aria-label={`Marcar ${proyecto(z.slug)?.nombre} en la foto`}
              aria-pressed={sel === z.slug}
              onClick={() => setSel(z.slug)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(z.slug))}
            />
          ))}
        </svg>
      </div>

      <div className={s.panel}>
        <div className={`${s.ficha} fade`} key={p.slug}>
          <p className="eyebrow">{p.tipo} · {ESTADO_LABEL[p.estado]}</p>
          <h3>{p.nombre}</h3>
          <p className={s.resumen}>{p.resumen}</p>
          <Flecha href={`/proyectos/${p.slug}`}>Ver {p.corto}</Flecha>
        </div>
        <div className={s.cerca}>
          <p className="eyebrow">Cerca del macroproyecto</p>
          <ul>{CERCA.map((c) => <li key={c}>{c}</li>)}</ul>
          <Flecha href={mapa}>Cómo llegar a la sala de ventas</Flecha>
        </div>
      </div>
    </div>
  );
}
