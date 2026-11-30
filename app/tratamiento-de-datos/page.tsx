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
      <PageHead num="L-02" titulo="Documento legal" dato="Ley 1581 de 2012" h1="Política de tratamiento de datos" />
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <article className={s.prosa}>
            {bloques.map((b, i) => (b.t === "h" ? <h2 key={i}>{b.x}</h2> : <p key={i}>{b.x}</p>))}
          </article>
        </div>
      </section>
    </>
  );
}
