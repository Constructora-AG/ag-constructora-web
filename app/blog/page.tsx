import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { POSTS } from "@/lib/blog";
import s from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog: subsidios, crédito y proceso de compra",
  description: "Guías de AG Constructora sobre el subsidio Mi Casa Ya, el proceso de compra de vivienda VIS y VIP y la visita a la sala de ventas.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <PageHead eyebrow={`${POSTS.length} artículos`} h1="Antes de comprar"
        lead="Lo que necesitas saber sobre subsidios, crédito y cada paso del proceso de compra." />
      <section className="section">
        <div className="wrap">
          <ul className={s.lista}>
            {POSTS.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/blog/${p.slug}`} className={s.item}>
                  <span className={s.img}><Image src={p.imagen} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></span>
                  <span className="eyebrow">{p.categoria}</span>
                  <h2 className={s.titulo}>{p.titulo}</h2>
                  <p className={s.resumen}>{p.resumen}</p>
                  <span className="flecha">Leer <svg viewBox="0 0 36 12" aria-hidden><path d="M0 6h34M28 1l6 5-6 5" /></svg></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
