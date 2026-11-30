"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./Galeria.module.css";

type Foto = { src: string; alt: string };

/**
 * Galería en su propio marco: la foto elegida cambia dentro del cuadro grande,
 * sin ventanas emergentes. Las miniaturas van debajo, en fila.
 */
export default function Galeria({ fotos, nombre }: { fotos: Foto[]; nombre: string }) {
  const [i, setI] = useState(0);
  const mover = (d: number) => setI((v) => (v + d + fotos.length) % fotos.length);

  return (
    <div className={s.gal} data-reveal role="region" aria-roledescription="galería" aria-label={`Fotos de ${nombre}`}
      onKeyDown={(e) => { if (e.key === "ArrowRight") mover(1); if (e.key === "ArrowLeft") mover(-1); }}>
      <div className={s.marco}>
        {fotos.map((f, n) => (
          <Image key={f.src} src={f.src} alt={n === i ? f.alt : ""} fill sizes="(max-width: 1100px) 100vw, 1300px" className={n === i ? s.on : undefined} priority={n === 0} />
        ))}
        <div className={s.ctrl}>
          <span className={s.cuenta} aria-live="polite">{String(i + 1).padStart(2, "0")} / {String(fotos.length).padStart(2, "0")}</span>
          <button onClick={() => mover(-1)} aria-label="Foto anterior"><svg viewBox="0 0 36 12" aria-hidden><path d="M36 6H2M8 1 2 6l6 5" /></svg></button>
          <button onClick={() => mover(1)} aria-label="Foto siguiente"><svg viewBox="0 0 36 12" aria-hidden><path d="M0 6h34M28 1l6 5-6 5" /></svg></button>
        </div>
      </div>
      <ul className={s.tira}>
        {fotos.map((f, n) => (
          <li key={f.src}>
            <button onClick={() => setI(n)} aria-label={`Ver foto: ${f.alt}`} aria-current={n === i} className={s.mini}>
              <Image src={f.src} alt="" fill sizes="160px" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
