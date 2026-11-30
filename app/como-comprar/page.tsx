import type { Metadata } from "next";
import Link from "next/link";
import { Cajetin, FAQ, Faq, PageHead, Pasos } from "@/components/ui";
import { ECONOMIA, SITE, pesos } from "@/lib/site";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Cómo comprar tu vivienda VIS o VIP",
  description: "Los cinco pasos para comprar con AG Constructora: visita, subsidio Mi Casa Ya, crédito, separación y entrega. Requisitos y preguntas frecuentes.",
  alternates: { canonical: "/como-comprar" },
};

export default function ComoComprar() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <PageHead
        num="G-01"
        titulo="Guía de compra"
        dato="5 pasos"
        h1={<>De la visita<br />a las llaves</>}
        lead="Así es el proceso para comprar tu apartamento en Reservas del Manantial, desde la primera visita hasta la entrega."
      >
        <a href={SITE.abcCompra} className="btn btn--linea" target="_blank" rel="noopener">Descargar el ABC de la compra (PDF)</a>
      </PageHead>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap"><Pasos /></div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="G-02" titulo="Requisitos de Mi Casa Ya" dato={`SMMLV ${ECONOMIA.anio}: ${pesos(ECONOMIA.smmlv)}`} />
          <div className={s.notas}>
            <div>
              <h2 className="display d-s">Quién puede postularse</h2>
              <ul>
                <li>Hogares con ingresos de hasta 4 salarios mínimos.</li>
                <li>Clasificados en el Sisbén IV entre los grupos A1 y D20.</li>
                <li>Que ningún miembro tenga vivienda propia en el país.</li>
                <li>Que compren vivienda nueva VIS o VIP.</li>
              </ul>
            </div>
            <div>
              <h2 className="display d-s">Cuánto da</h2>
              <ul>
                <li>Sisbén A1 a C8: {ECONOMIA.subsidio.sisbenAltoSmmlv} salarios mínimos.</li>
                <li>Sisbén C9 a D20: {ECONOMIA.subsidio.sisbenMedioSmmlv} salarios mínimos.</li>
                <li>Se puede sumar el subsidio de tu caja de compensación.</li>
              </ul>
              <Link href="/simulador" className="link-cota">Calcular con mis datos →</Link>
            </div>
            <div>
              <h2 className="display d-s">Dónde consultar</h2>
              <p>Las condiciones las define el Ministerio de Vivienda y pueden cambiar. Revisa siempre la fuente oficial.</p>
              <a href={SITE.miCasaYa} target="_blank" rel="noopener" className="link-cota">Mi Casa Ya · Minvivienda ↗</a>
              <a href={SITE.sisben} target="_blank" rel="noopener" className="link-cota">Consulta tu grupo del Sisbén ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="G-03" titulo="Preguntas frecuentes" dato={`${FAQ.length} preguntas`} />
          <Faq />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
