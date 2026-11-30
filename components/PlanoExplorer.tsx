"use client";

import Image from "next/image";
import { useState } from "react";
import PlanoAqua, { areaDe } from "./PlanoAqua";
import { AQUA_ESPACIOS } from "@/lib/planos";
import { numero } from "@/lib/site";
import s from "./PlanoExplorer.module.css";

export default function PlanoExplorer() {
  const [activo, setActivo] = useState("sala");
  const [hover, setHover] = useState<string | null>(null);
  const id = hover ?? activo;
  const e = AQUA_ESPACIOS.find((x) => x.id === id)!;
  const suma = AQUA_ESPACIOS.reduce((acc, x) => acc + areaDe(x), 0);

  return (
    <div className={s.explorer}>
      <div className={s.plano}>
        <PlanoAqua idPrefix="exp" interactivo activo={id} onSelect={setActivo} onHover={setHover} className={s.svg}
          titulo="Plano interactivo del apartamento AQUA. Elige un espacio para ver su render y medidas." />
        <p className={`mono ${s.pista}`}>Toca un espacio del plano</p>
      </div>

      <aside className={s.ficha} aria-live="polite">
        <div className={s.lista} role="tablist" aria-label="Espacios del apartamento">
          {AQUA_ESPACIOS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === id} className={s.tab} onClick={() => setActivo(x.id)}>
              {x.nombre}
            </button>
          ))}
        </div>

        <div className={s.render}>
          {e.render ? (
            <Image key={e.id} src={e.render} alt={`Render de referencia: ${e.nombre.toLowerCase()} de AQUA`} fill sizes="(max-width: 900px) 100vw, 40vw" />
          ) : (
            <div className={s.sinRender}>
              <span className="mono">Sin render de este espacio</span>
            </div>
          )}
          <span className={s.etq}>Render de referencia</span>
        </div>

        <div className={s.datos}>
          <h3 className="display d-m">{e.nombre}</h3>
          <p>{e.nota}</p>
          <dl>
            <div><dt className="mono">Medidas</dt><dd>{numero(e.ancho, 2)} × {numero(e.largo, 2)} m</dd></div>
            <div><dt className="mono">Área aprox.</dt><dd>{numero(areaDe(e), 2)} m²</dd></div>
            <div><dt className="mono">Del total</dt><dd>{numero((areaDe(e) / suma) * 100, 0)} %</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
