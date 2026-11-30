"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import s from "./Bloques.module.css";

const LUGARES = [
  {
    n: "Soledad", num: "1.400", u: "viviendas", foto: "/img/hv/manantial-aereo.webp", alt: "Reservas del Manantial en Soledad",
    items: [["AQUA Club Residencial", "400 · en venta", "aqua"], ["La Fontana Home Club", "480 · en venta", "la-fontana"], ["Cascada Real", "320 · en obra", "cascada-real"], ["Portal de Soledad", "200 · entregado", "portal-de-soledad"], ["Plaza 63", "20 locales · comercial", "plaza-63"]],
  },
  {
    n: "Sabanagrande", num: "204", u: "casas VIP", foto: "/img/hv/sanantonio-aereo-2.webp", alt: "Urbanización San Antonio en Sabanagrande",
    items: [["Urbanización San Antonio", "204 · entregado", "san-antonio"], ["Lote por casa", "78 m²"], ["Área de urbanismo", "3 hectáreas"]],
  },
  {
    n: "Galapa", num: "27", u: "casas", foto: "/img/hv/galapa-casas.webp", alt: "Casas de Casa Grande en Galapa",
    items: [["Casa Grande", "27 · entregado", "casa-grande"], ["Construidos", "2.305 m²"], ["Ubicación", "casco urbano"]],
  },
  {
    n: "Santa Marta", num: "300", u: "casas VIP", foto: "/img/hv/acacias-casas.webp", alt: "Casas de Las Acacias en Santa Marta",
    items: [["Las Acacias", "300 · entregado", "las-acacias"], ["Construidos", "9.205 m²"], ["Para", "Organización Popular de Vivienda"]],
  },
];

/** Selector de municipio: cambia la foto, el número de viviendas y la lista de obras. */
export default function Lugares() {
  const [i, setI] = useState(0);
  const L = LUGARES[i];
  return (
    <div data-reveal>
      <div className="tabs" role="tablist" aria-label="Municipios">
        {LUGARES.map((x, n) => (
          <button key={x.n} role="tab" aria-selected={n === i} onClick={() => setI(n)}>{x.n}</button>
        ))}
      </div>
      <div className={s.lugar} role="tabpanel" aria-label={L.n}>
        <div className={s.lugarFoto}>
          {LUGARES.map((x, n) => (
            <Image key={x.foto} src={x.foto} alt={x.alt} fill sizes="(max-width: 1100px) 100vw, 55vw" className={n === i ? s.on : undefined} />
          ))}
        </div>
        <div className={`${s.lugarTxt} fade`} key={i}>
          <p className="eyebrow">{L.n}</p>
          <p className={s.lugarNum}>{L.num}<small>{L.u}</small></p>
          <ul className={s.lista}>
            {L.items.map(([a, b, slug]) => (
              <li key={a}>
                {slug ? <Link href={`/proyectos/${slug}`}>{a}</Link> : <span>{a}</span>}
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
