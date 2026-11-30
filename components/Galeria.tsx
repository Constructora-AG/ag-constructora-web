"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./Galeria.module.css";

type Foto = { src: string; alt: string };

export default function Galeria({ fotos, nombre }: { fotos: Foto[]; nombre: string }) {
  const [i, setI] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  const abrir = (n: number) => {
    setI(n);
    dlg.current?.showModal();
  };
  const cerrar = useCallback(() => {
    dlg.current?.close();
    setI(null);
  }, []);
  const mover = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + fotos.length) % fotos.length)), [fotos.length]);

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (i === null) return;
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [i, mover]);

  return (
    <>
      <ul className={s.grid}>
        {fotos.map((f, n) => (
          <li key={f.src} className={n === 0 ? s.grande : undefined} data-reveal>
            <button onClick={() => abrir(n)} className={s.thumb} aria-label={`Ampliar foto: ${f.alt}`}>
              <Image src={f.src} alt="" fill sizes={n === 0 ? "(max-width: 800px) 100vw, 60vw" : "(max-width: 800px) 50vw, 25vw"} />
              <span className={s.pie}>
                <span className="mono">{String(n + 1).padStart(2, "0")}</span> {f.alt}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dlg} className={s.dialog} onClose={() => setI(null)} onClick={(e) => e.target === dlg.current && cerrar()} aria-label={`Galería de ${nombre}`}>
        {i !== null && (
          <figure className={s.fig}>
            <div className={s.full}>
              <Image src={fotos[i].src} alt={fotos[i].alt} fill sizes="100vw" />
            </div>
            <figcaption>
              <span className="mono">{i + 1} / {fotos.length}</span>
              <span>{fotos[i].alt}</span>
            </figcaption>
          </figure>
        )}
        <button className={`${s.nav} ${s.prev}`} onClick={() => mover(-1)} aria-label="Foto anterior">←</button>
        <button className={`${s.nav} ${s.next}`} onClick={() => mover(1)} aria-label="Foto siguiente">→</button>
        <button className={s.cerrar} onClick={cerrar} aria-label="Cerrar galería">×</button>
      </dialog>
    </>
  );
}
