"use client";

import Image from "next/image";
import { useState } from "react";
import type { Tipologia } from "@/lib/proyectos";
import { numero } from "@/lib/site";
import s from "./Tipologias.module.css";

export default function Tipologias({ tipos }: { tipos: Tipologia[] }) {
  const [i, setI] = useState(0);
  const t = tipos[i];
  return (
    <div data-reveal>
      {tipos.length > 1 && (
        <div className="tabs" role="tablist" aria-label="Tipos de apartamento">
          {tipos.map((x, n) => (
            <button key={x.nombre} role="tab" aria-selected={n === i} onClick={() => setI(n)}>
              {numero(x.area, x.area % 1 ? 2 : 0)} m² · {x.nombre.replace(/ · .*$/, "").replace(/^Apartamento\s*/i, "") || "Tipo"}
            </button>
          ))}
        </div>
      )}
      <div className={s.cuerpo} role={tipos.length > 1 ? "tabpanel" : undefined}>
        <div className={s.plano}>
          {t.plano ? (
            <Image key={t.plano} src={t.plano} alt={`Plano ${t.nombre}`} fill sizes="(max-width: 1100px) 100vw, 55vw" className="fade" />
          ) : (
            <p className="muted">Plano disponible en la sala de ventas</p>
          )}
        </div>
        <div className={`${s.datos} fade`} key={i}>
          <h3>{t.nombre}</h3>
          <dl className={s.resumen}>
            <div><dt>Área</dt><dd>{numero(t.area, 2)} m²</dd></div>
            <div><dt>Alcobas</dt><dd>{t.alcobas}</dd></div>
            <div><dt>Baños</dt><dd>{t.banos}</dd></div>
          </dl>
          <p className="eyebrow">Espacios</p>
          <ul className={s.espacios}>
            {t.espacios.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
