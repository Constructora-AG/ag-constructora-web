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
        eyebrow="Reservas del Manantial"
        h1="Compara los proyectos"
        lead="Elige los proyectos y activa «Solo diferencias» para ver de un vistazo qué cambia entre uno y otro."
        foto="/img/hv/fontana-piscina-render.webp"
        fotoAlt="Piscina de La Fontana Home Club"
      />
      <section className="section">
        <div className="wrap">
          <Comparador />
        </div>
      </section>
    </>
  );
}
