import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
                <h1 className="display d-xl">No encontramos esta página</h1>
        <p className="lead muted" style={{ margin: "24px 0 32px" }}>Puede que la dirección haya cambiado con el nuevo sitio. Empieza por los proyectos o vuelve al inicio.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/proyectos" className="btn">Ver proyectos</Link>
          <Link href="/" className="btn btn--linea">Ir al inicio</Link>
        </div>
      </div>
    </section>
  );
}
