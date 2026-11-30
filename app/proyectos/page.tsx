import type { Metadata } from "next";
import { Cab, CuadroAreas, Flecha, PageHead, ProyectoCard } from "@/components/ui";
import { PROYECTOS, TOTALES, m2Construidos } from "@/lib/proyectos";
import { numero } from "@/lib/site";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Proyectos de vivienda en Soledad y el Atlántico",
  description: "AQUA, La Fontana y Cascada Real en venta en Reservas del Manantial, Soledad. Plaza 63 y los proyectos ya entregados por AG Constructora.",
  alternates: { canonical: "/proyectos" },
};

export default function Proyectos() {
  const venta = PROYECTOS.filter((p) => p.estado === "en-venta" || p.estado === "en-obra");
  const comercial = PROYECTOS.filter((p) => p.estado === "comercial");
  const hechos = PROYECTOS.filter((p) => p.estado === "entregado");
  const vivienda = PROYECTOS.filter((p) => p.tipo !== "Comercial");
  return (
    <>
      <PageHead
        eyebrow={`${TOTALES.proyectos} proyectos · ${numero(TOTALES.viviendas)} viviendas`}
        h1="Proyectos"
        lead="Tres conjuntos en venta en Reservas del Manantial, un centro comercial en la Calle 63 y cuatro proyectos ya entregados en el Atlántico y el Magdalena."
        foto="/img/hv/manantial-aereo.webp"
        fotoAlt="Vista aérea de Reservas del Manantial en Soledad"
      >
        <Flecha href="/comparar" claro>Comparar los proyectos en venta</Flecha>
      </PageHead>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="En venta" titulo="Reservas del Manantial, Soledad" />
          <div className="grid-3">{venta.map((p) => <ProyectoCard key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Comercial" titulo="Locales sobre la Calle 63" />
          {comercial.map((p) => (
            <div key={p.slug} className={s.ancho}><ProyectoCard p={p} grande /></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Entregados" titulo={`${numero(hechos.reduce((a, p) => a + (p.unidades ?? 0), 0))} familias ya viven en nuestras obras`} />
          <div className={s.cuatro}>{hechos.map((p) => <ProyectoCard key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Cuadro de áreas" titulo="Proyecto por proyecto" />
          <div className="desde-eje" data-reveal>
            <CuadroAreas filas={vivienda} totalUnidades={TOTALES.viviendas} totalM2={vivienda.reduce((a, p) => a + m2Construidos(p), 0)} />
          </div>
        </div>
      </section>
    </>
  );
}
