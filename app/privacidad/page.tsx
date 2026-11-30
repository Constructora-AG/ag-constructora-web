import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { leerLegal } from "@/lib/legal";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad de AG Constructora (Constructora Anaya Giraldo S.A.S.), conforme a la Ley 1581 de 2012.",
  alternates: { canonical: "/privacidad" },
};

export default function Legal() {
  const bloques = leerLegal("aviso-de-privacidad");
  return (
    <>
      <PageHead num="L-01" titulo="Documento legal" dato="Ley 1581 de 2012" h1="Aviso de privacidad" />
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
