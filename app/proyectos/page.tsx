import type { Metadata } from "next";
import Link from "next/link";
import { Cajetin, PageHead, ProyectoCard } from "@/components/ui";
import { PROYECTOS, TOTALES } from "@/lib/proyectos";
import { numero } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proyectos de vivienda en Soledad y el Atlántico",
  description: "AQUA, La Fontana y Cascada Real en venta en Reservas del Manantial, Soledad. Plaza 63 y los proyectos ya entregados por AG Constructora.",
  alternates: { canonical: "/proyectos" },
};

export default function Proyectos() {
  const venta = PROYECTOS.filter((p) => p.estado === "en-venta" || p.estado === "en-obra");
  const comercial = PROYECTOS.filter((p) => p.estado === "comercial");
  const hechos = PROYECTOS.filter((p) => p.estado === "entregado");
  return (
    <>
      <PageHead
        num="P-00"
        titulo="Índice de proyectos"
        dato={`${TOTALES.proyectos} proyectos · ${numero(TOTALES.viviendas)} viviendas`}
        h1={<>Todos los<br />proyectos</>}
        lead="Tres conjuntos en venta en Reservas del Manantial, un centro comercial en la Calle 63 y cuatro proyectos ya entregados en el Atlántico y el Magdalena."
      >
        <Link href="/comparar" className="link-cota">Comparar proyectos en venta →</Link>
      </PageHead>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Cajetin num="P-01" titulo="En venta" dato="Reservas del Manantial · Soledad" />
          <div className="grid-3">{venta.map((p, i) => <ProyectoCard key={p.slug} p={p} n={i + 1} />)}</div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="P-02" titulo="Comercial" dato="Calle 63 · Soledad" />
          <div className="grid-3">{comercial.map((p) => <ProyectoCard key={p.slug} p={p} />)}</div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="P-03" titulo="Entregados" dato={`${hechos.reduce((a, p) => a + (p.unidades ?? 0), 0)} viviendas`} />
          <div className="grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {hechos.map((p) => <ProyectoCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>
    </>
  );
}
