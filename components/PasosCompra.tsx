"use client";

import Image from "next/image";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { PASOS } from "./ui";
import s from "./Bloques.module.css";

const Arrow = () => (
  <svg viewBox="0 0 36 12" aria-hidden><path d="M0 6h34M28 1l6 5-6 5" /></svg>
);

/** Los cinco pasos en el bloque verde de la marca: el paso elegido cambia el texto y la foto. */
export default function PasosCompra() {
  const [i, setI] = useState(0);
  const p = PASOS[i];
  return (
    <div className={s.pasos} data-reveal>
      <div className={s.panel} role="tablist" aria-label="Pasos de la compra">
        <p>El proceso</p>
        {PASOS.map((x, n) => (
          <button key={x.corto} role="tab" id={`paso-${n}`} aria-selected={n === i} aria-controls="paso-panel" onClick={() => setI(n)}>
            <span>{String(n + 1).padStart(2, "0")}</span>
            <span>{x.corto}</span>
          </button>
        ))}
      </div>
      <div className={`${s.pasoTxt} fade`} key={i} id="paso-panel" role="tabpanel" aria-labelledby={`paso-${i}`}>
        <p className="eyebrow">Paso {String(i + 1).padStart(2, "0")}</p>
        <h3>{p.t}</h3>
        <p>{p.d}</p>
        <div className={s.pasoLinks}>
          {p.links?.map((l) => (
            <a key={l.h} className="flecha" href={l.h} target="_blank" rel="noopener">{l.l} <Arrow /></a>
          ))}
          {i === 0 && <a className="flecha" href={waLink()} target="_blank" rel="noopener">Agendar visita <Arrow /></a>}
        </div>
      </div>
      <div className={s.pasoFoto}>
        {PASOS.map((x, n) => (
          <Image key={x.foto} src={x.foto} alt={x.alt} fill sizes="(max-width: 700px) 100vw, 38vw" className={n === i ? s.on : undefined} />
        ))}
      </div>
    </div>
  );
}
