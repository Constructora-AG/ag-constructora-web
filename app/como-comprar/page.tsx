import type { Metadata } from "next";
import PasosCompra from "@/components/PasosCompra";
import { Cab, FAQ, Faq, Flecha, PageHead } from "@/components/ui";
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
  const S = ECONOMIA.subsidio;
  return (
    <>
      <PageHead
        eyebrow="Guía de compra"
        h1="Cómo comprar tu apartamento"
        lead="Así es el proceso en Reservas del Manantial, desde la primera visita a la sala de ventas hasta el día en que recibes las llaves."
        foto="/img/visita-llave.webp"
        fotoAlt="Entrega de llaves de un apartamento"
      >
        <Flecha href={SITE.abcCompra} claro>ABC de la compra (PDF)</Flecha>
      </PageHead>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="El proceso" titulo="De la visita a las llaves, en cinco pasos" />
          <PasosCompra />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Mi Casa Ya" titulo="Quién puede recibir el subsidio" sub={`Con el salario mínimo de ${ECONOMIA.anio}: ${pesos(ECONOMIA.smmlv)}. Las condiciones las define el Ministerio de Vivienda y pueden cambiar.`} />
          <div className={s.notas} data-reveal>
            <div>
              <h3>Requisitos</h3>
              <ul>
                <li>Ingresos del hogar de hasta 4 salarios mínimos.</li>
                <li>Sisbén IV entre los grupos A1 y D20.</li>
                <li>Ningún miembro del hogar con vivienda propia.</li>
                <li>Compra de vivienda nueva VIS o VIP.</li>
              </ul>
            </div>
            <div>
              <h3>Cuánto da</h3>
              <ul>
                <li>Sisbén A1 a C8: {S.sisbenAltoSmmlv} salarios mínimos ({pesos(S.sisbenAltoSmmlv * ECONOMIA.smmlv)}).</li>
                <li>Sisbén C9 a D20: {S.sisbenMedioSmmlv} salarios mínimos ({pesos(S.sisbenMedioSmmlv * ECONOMIA.smmlv)}).</li>
                <li>Se puede sumar el subsidio de tu caja de compensación.</li>
              </ul>
              <Flecha href="/simulador">Calcular con mis datos</Flecha>
            </div>
            <div>
              <h3>Dónde consultar</h3>
              <ul>
                <li>Tu postulación, en el portal de Mi Casa Ya.</li>
                <li>Tu grupo, en la consulta del Sisbén.</li>
              </ul>
              <Flecha href={SITE.miCasaYa}>Mi Casa Ya</Flecha>
              <Flecha href={SITE.sisben}>Consultar Sisbén</Flecha>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Preguntas" titulo="Lo que nos preguntan antes de separar" />
          <div className="desde-eje" data-reveal><Faq /></div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
