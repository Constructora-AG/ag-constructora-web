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
    <div className={s.tip}>
      <div className={s.tabs} role="tablist" aria-label="Tipos de apartamento">
        {tipos.map((x, n) => (
          <button key={x.nombre} role="tab" aria-selected={n === i} onClick={() => setI(n)} className={s.tab}>
            <span className="mono">{numero(x.area, x.area % 1 ? 2 : 0)} m²</span>
            {x.nombre.replace(/ · .*$/, "")}
          </button>
        ))}
      </div>
      <div className={s.cuerpo} role="tabpanel">
        <div className={s.plano}>
          {t.plano ? (
            <Image key={t.plano} src={t.plano} alt={`Plano ${t.nombre}`} fill sizes="(max-width: 900px) 100vw, 55vw" />
          ) : (
            <p className="mono">Plano disponible en la sala de ventas</p>
          )}
        </div>
        <div className={s.datos}>
          <h3 className="display d-m">{t.nombre}</h3>
          <dl className={s.resumen}>
            <div><dt className="mono">Área</dt><dd>{numero(t.area, 2)} m²</dd></div>
            <div><dt className="mono">Alcobas</dt><dd>{t.alcobas}</dd></div>
            <div><dt className="mono">Baños</dt><dd>{t.banos}</dd></div>
          </dl>
          <p className="mono cota-txt">Espacios</p>
          <ul className={s.espacios}>
            {t.espacios.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
