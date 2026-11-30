"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { proyecto, ESTADO_LABEL } from "@/lib/proyectos";
import { SITE } from "@/lib/site";
import s from "./MapaManantial.module.css";

const ZONAS = [
  { slug: "la-fontana", poly: "90,200 590,200 590,288 1330,288 1330,402 0,402 0,290", pin: [300, 250] },
  { slug: "aqua", poly: "0,404 592,412 592,762 0,762", pin: [300, 600] },
  { slug: "cascada-real", poly: "598,420 1600,408 1600,742 598,762", pin: [1100, 600] },
] as const;

const CERCA = [
  "C.C. Nuestro Atlántico",
  "Terminal Metropolitana de Transportes",
  "Estación de Transmetro Portal de Soledad",
  "Estadio Metropolitano",
  "Alcaldía de Soledad",
  "Aeropuerto Ernesto Cortissoz",
];

export default function MapaManantial() {
  const [sel, setSel] = useState<string>("aqua");
  const p = proyecto(sel)!;
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE.direccion}, ${SITE.ciudad}`)}`;

  return (
    <div className={s.mapa}>
      <div className={s.foto}>
        <Image src="/img/hv/manantial-aereo.webp" alt="Vista aérea de Reservas del Manantial con AQUA, La Fontana y Cascada Real" fill sizes="(max-width: 1000px) 100vw, 65vw" />
        <svg viewBox="0 0 1600 796" preserveAspectRatio="xMidYMid slice" className={s.capa}>
          {ZONAS.map((z) => (
            <polygon
              key={z.slug}
              points={z.poly}
              className={s.zona}
              data-on={sel === z.slug}
              tabIndex={0}
              role="button"
              aria-label={`Ver ${proyecto(z.slug)?.nombre}`}
              aria-pressed={sel === z.slug}
              onClick={() => setSel(z.slug)}
              onMouseEnter={() => setSel(z.slug)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSel(z.slug))}
            />
          ))}
        </svg>
        <span className={s.norte} aria-hidden>N ↑</span>
      </div>

      <div className={s.panel}>
        <div className={s.selector} role="tablist" aria-label="Conjuntos de Reservas del Manantial">
          {ZONAS.map((z) => {
            const pz = proyecto(z.slug)!;
            return (
              <button key={z.slug} role="tab" aria-selected={sel === z.slug} onClick={() => setSel(z.slug)} className={s.opt}>
                <span>{pz.corto}</span>
                <span className="mono">{pz.tipo}</span>
              </button>
            );
          })}
        </div>

        <div className={s.ficha} key={p.slug}>
          <span className={`sello ${p.estado === "en-obra" ? "sello--obra" : ""}`}>{ESTADO_LABEL[p.estado]}</span>
          <h3 className="display d-m">{p.nombre}</h3>
          <p>{p.resumen}</p>
          <dl className={s.cifras}>
            {p.cifras.slice(0, 4).map((c) => (
              <div key={c.etiqueta}><dt>{c.valor}</dt><dd className="mono">{c.etiqueta}</dd></div>
            ))}
          </dl>
          <Link href={`/proyectos/${p.slug}`} className="link-cota">Ver proyecto →</Link>
        </div>

        <div className={s.cerca}>
          <p className="mono cota-txt">Cerca del macroproyecto</p>
          <ul>{CERCA.map((c) => <li key={c}>{c}</li>)}</ul>
          <a href={mapa} target="_blank" rel="noopener" className="link-cota">Cómo llegar a la sala de ventas ↗</a>
        </div>
      </div>
    </div>
  );
}
