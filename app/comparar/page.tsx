import type { Metadata } from "next";
import Comparador from "@/components/Comparador";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = {
  title: "Comparar AQUA, La Fontana y Cascada Real",
  description: "Compara lado a lado área, precio, alcobas, baños y zonas comunes de los proyectos de AG Constructora en Reservas del Manantial, Soledad.",
  alternates: { canonical: "/comparar" },
};

export default function CompararPage() {
  return (
    <>
      <PageHead
        num="C-03"
        titulo="Cuadro comparativo"
        dato="Reservas del Manantial"
        h1={<>Compara<br />lado a lado</>}
        lead="Elige los proyectos y activa «Mostrar solo diferencias» para ver de un vistazo qué cambia entre uno y otro."
      />
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Comparador />
        </div>
      </section>
    </>
  );
}
