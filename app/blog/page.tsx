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
      <PageHead num="B-00" titulo="Blog" dato={`${POSTS.length} artículos`} h1={<>Subsidios,<br />noticias y tips</>}
        lead="Lo que necesitas saber antes de comprar: subsidios, crédito y cada paso del proceso." />
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ul className={s.lista}>
            {POSTS.map((p) => (
              <li key={p.slug} data-reveal>
                <Link href={`/blog/${p.slug}`} className={s.item}>
                  <div className={s.img}><Image src={p.imagen} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  <div className={s.txt}>
                    <span className="mono cota-txt">{p.categoria}</span>
                    <h2 className="display d-s">{p.titulo}</h2>
                    <p>{p.resumen}</p>
                    <span className="link-cota">Leer →</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
