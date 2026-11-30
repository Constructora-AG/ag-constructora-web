import Link from "next/link";
import { Cajetin } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <Cajetin num="404" titulo="Lámina no encontrada" />
        <h1 className="display d-xl">Esta página<br />no está en el plano</h1>
        <p className="lead muted" style={{ margin: "24px 0 32px" }}>Puede que la dirección haya cambiado con el nuevo sitio. Empieza por los proyectos o vuelve al inicio.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/proyectos" className="btn">Ver proyectos</Link>
          <Link href="/" className="btn btn--linea">Ir al inicio</Link>
        </div>
      </div>
    </section>
  );
}
