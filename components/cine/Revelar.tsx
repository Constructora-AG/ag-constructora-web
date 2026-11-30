"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import s from "./cine.module.css";

export type Item = { href: string; titulo: string; detalle: string; img: string };

/** Lista tipográfica grande: al pasar el cursor, la foto lo sigue. */
export default function Revelar({ items }: { items: Item[] }) {
  const [activo, setActivo] = useState<number | null>(null);
  const foto = useRef<HTMLDivElement>(null);

  const mover = (e: React.PointerEvent) => {
    if (!foto.current) return;
    foto.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -55%)`;
  };

  return (
    <div className={s.revelar} onPointerMove={mover} onPointerLeave={() => setActivo(null)}>
      <ul>
        {items.map((it, i) => (
          <li key={it.href} onPointerEnter={() => setActivo(i)} data-off={activo !== null && activo !== i}>
            <Link href={it.href} onFocus={() => setActivo(i)} onBlur={() => setActivo(null)}>
              <span className={s.revTitulo}>{it.titulo}</span>
              <span className={s.revDetalle}>{it.detalle}</span>
              <span className={s.revMovil}><Image src={it.img} alt="" fill sizes="40vw" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={foto} className={s.revFoto} data-on={activo !== null} aria-hidden>
        {items.map((it, i) => (
          <Image key={it.href} src={it.img} alt="" fill sizes="30vw" style={{ opacity: activo === i ? 1 : 0 }} />
        ))}
      </div>
    </div>
  );
}
