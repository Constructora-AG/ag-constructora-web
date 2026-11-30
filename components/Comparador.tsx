"use client";

import Link from "next/link";
import { useState } from "react";
import { PROYECTOS, ESTADO_LABEL, type Proyecto } from "@/lib/proyectos";
import { ECONOMIA, numero, pesos } from "@/lib/site";
import s from "./Comparador.module.css";

const CANDIDATOS = PROYECTOS.filter((p) => ["aqua", "la-fontana", "cascada-real", "portal-de-soledad"].includes(p.slug));

const AMENIDADES: [string, string[]][] = [
  ["Piscina", ["piscina"]],
  ["Cancha múltiple o de vóley", ["cancha"]],
  ["Salón social", ["salón social"]],
  ["Parque infantil", ["parque infantil", "salón infantil"]],
  ["Parque de mascotas", ["mascotas"]],
  ["Gimnasio biosaludable", ["gym", "gimnasio"]],
  ["Zona BBQ", ["bbq"]],
  ["Zona zen", ["zen"]],
  ["Coworking", ["coworking"]],
  ["Lavandería", ["lavander"]],
  ["Oratorio", ["oratorio"]],
  ["Senderos peatonales", ["sendero"]],
  ["Salón de juegos", ["juegos"]],
];

const tiene = (p: Proyecto, claves: string[]) => p.amenidades.some((a) => claves.some((c) => a.toLowerCase().includes(c)));

export default function Comparador() {
  const [sel, setSel] = useState<string[]>(["aqua", "la-fontana", "cascada-real"]);
  const [soloDif, setSoloDif] = useState(false);
  const cols = CANDIDATOS.filter((p) => sel.includes(p.slug));

  const toggle = (slug: string) =>
    setSel((v) => (v.includes(slug) ? (v.length > 2 ? v.filter((x) => x !== slug) : v) : [...v, slug]));

  const filas: { l: string; v: (p: Proyecto) => string }[] = [
    { l: "Tipo de vivienda", v: (p) => (p.tipo === "VIP" ? "VIP · interés prioritario" : "VIS · interés social") },
    { l: "Estado", v: (p) => ESTADO_LABEL[p.estado] },
    { l: "Precio de referencia", v: (p) => (p.precioSmmlv ? `${p.precioSmmlv} SMMLV ≈ ${pesos(p.precioSmmlv * ECONOMIA.smmlv)}` : "Consultar en sala de ventas") },
    { l: "Área", v: (p) => (p.areas ?? []).map((a) => `${numero(a, a % 1 ? 2 : 0)} m²`).join(" y ") },
    { l: "Alcobas", v: (p) => p.alcobas ?? "—" },
    { l: "Baños", v: (p) => p.banos ?? "—" },
    { l: "Apartamentos", v: (p) => (p.unidades ? numero(p.unidades) : "—") },
    { l: "Torres", v: (p) => p.torres ?? "—" },
    { l: "Zonas comunes", v: (p) => `${p.amenidades.length}` },
  ];

  const filasAm = AMENIDADES.filter(([, k]) => {
    if (!soloDif) return true;
    const vals = cols.map((p) => tiene(p, k));
    return vals.some((x) => x !== vals[0]);
  });
  const filasDatos = filas.filter((f) => {
    if (!soloDif) return true;
    const vals = cols.map(f.v);
    return vals.some((x) => x !== vals[0]);
  });

  return (
    <div className={s.comp}>
      <div className={s.controles}>
        <fieldset className={s.elige}>
          <legend className="mono">Compara entre 2 y 4 proyectos</legend>
          <div className="chips">
            {CANDIDATOS.map((p) => (
              <label key={p.slug} className="chip">
                <input type="checkbox" checked={sel.includes(p.slug)} onChange={() => toggle(p.slug)} />
                {p.corto}
              </label>
            ))}
          </div>
        </fieldset>
        <label className={s.switch}>
          <input type="checkbox" checked={soloDif} onChange={(e) => setSoloDif(e.target.checked)} />
          <span aria-hidden />
          Mostrar solo diferencias
        </label>
      </div>

      <div className={s.scroll} role="region" aria-label="Tabla comparativa" tabIndex={0}>
        <table className={s.tabla} style={{ ["--n" as string]: cols.length }}>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Característica</span></th>
              {cols.map((p) => (
                <th key={p.slug} scope="col">
                  <span className="mono cota-txt">{p.tipo}</span>
                  <span className={s.nombre}>{p.corto}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filasDatos.map((f) => (
              <tr key={f.l}>
                <th scope="row">{f.l}</th>
                {cols.map((p) => <td key={p.slug}>{f.v(p)}</td>)}
              </tr>
            ))}
            <tr className={s.sep}><th colSpan={cols.length + 1} scope="rowgroup">Zonas comunes</th></tr>
            {filasAm.map(([l, k]) => (
              <tr key={l}>
                <th scope="row">{l}</th>
                {cols.map((p) => (
                  <td key={p.slug} className={s.check} data-si={tiene(p, k)}>
                    {tiene(p, k) ? <span aria-label="Sí">●</span> : <span aria-label="No">—</span>}
                  </td>
                ))}
              </tr>
            ))}
            <tr className={s.acciones}>
              <th scope="row"><span className="sr-only">Acciones</span></th>
              {cols.map((p) => (
                <td key={p.slug}>
                  <Link className="link-cota" href={`/proyectos/${p.slug}`}>Ver proyecto</Link>
                  {p.precioSmmlv && p.estado === "en-venta" && (
                    <Link className="link-cota" href={`/simulador?p=${p.slug}`}>Simular cuota</Link>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
