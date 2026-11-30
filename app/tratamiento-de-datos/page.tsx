import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { leerLegal } from "@/lib/legal";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos",
  description: "Política de tratamiento de datos de AG Constructora (Constructora Anaya Giraldo S.A.S.), conforme a la Ley 1581 de 2012.",
  alternates: { canonical: "/tratamiento-de-datos" },
};

export default function Legal() {
  const bloques = leerLegal("politica-de-datos");
  return (
    <>
      <PageHead eyebrow="Ley 1581 de 2012" h1="Política de tratamiento de datos" />
      <section className="section">
        <div className="wrap">
          <article className={`${s.prosa} desde-eje`}>
            {bloques.map((b, i) => (b.t === "h" ? <h2 key={i}>{b.x}</h2> : <p key={i}>{b.x}</p>))}
          </article>
        </div>
      </section>
    </>
  );
}
