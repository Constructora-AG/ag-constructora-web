"use client";

import Image from "next/image";
import { useState } from "react";
import { AQUA_ESPACIOS, PLANO_VB } from "@/lib/planos";
import { numero } from "@/lib/site";
import { Flecha } from "./ui";
import s from "./Bloques.module.css";

/** El plano amoblado real de AQUA: cada espacio se toca y muestra sus medidas y su render. */
export default function PlanoReal({ cta = true }: { cta?: boolean }) {
  const [id, setId] = useState("sala");
  const e = AQUA_ESPACIOS.find((x) => x.id === id)!;
  return (
    <div className={s.plano} data-reveal>
      <div className={s.planoSvg}>
        <svg viewBox={`0 0 ${PLANO_VB.w} ${PLANO_VB.h}`} role="group" aria-label="Plano del apartamento AQUA de 46 metros cuadrados">
          <image href="/img/aqua-plano-amoblado.webp" x="0" y="0" width={PLANO_VB.w} height={PLANO_VB.h} />
          {AQUA_ESPACIOS.map((x) => (
            <polygon
              key={x.id}
              points={x.poly}
              className={x.id === id ? s.on : undefined}
              tabIndex={0}
              role="button"
              aria-pressed={x.id === id}
              aria-label={`${x.nombre}, ${numero(x.ancho, 2)} por ${numero(x.largo, 2)} metros`}
              onClick={() => setId(x.id)}
              onFocus={() => setId(x.id)}
            />
          ))}
        </svg>
        <p className={s.pista}>Toca un espacio del plano para ver sus medidas.</p>
      </div>
      <div className={s.ficha} aria-live="polite">
        <div className={s.render}>
          {AQUA_ESPACIOS.filter((x) => x.render).map((x) => (
            <Image key={x.id} src={x.render!} alt={x.id === id ? `Render de ${x.nombre.toLowerCase()} de AQUA` : ""} fill sizes="(max-width: 1100px) 100vw, 38vw"
              className={x.id === id || (!e.render && x.id === "sala") ? s.on : undefined} />
          ))}
        </div>
        <div className="fade" key={id}>
          <h3 className={s.fichaNombre}>{e.nombre}</h3>
          <p className={s.fichaNota}>{e.nota}</p>
        </div>
        <dl className={s.med}>
          <div><dt>Medidas</dt><dd>{numero(e.ancho, 2)} × {numero(e.largo, 2)} m</dd></div>
          <div><dt>Área</dt><dd>{numero(e.ancho * e.largo, 2)} m²</dd></div>
        </dl>
        {cta && <Flecha href="/simulador?p=aqua">Calcular mi cuota para AQUA</Flecha>}
      </div>
    </div>
  );
}
