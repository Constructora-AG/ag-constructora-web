import Link from "next/link";
import Apertura from "@/components/cine/Apertura";
import Interior from "@/components/cine/Interior";
import Proyectos from "@/components/cine/Proyectos";
import Revelar from "@/components/cine/Revelar";
import s from "@/components/cine/cine.module.css";
import MapaManantial from "@/components/MapaManantial";
import { construidos, proyecto } from "@/lib/proyectos";
import { waLink } from "@/lib/site";
import h from "./home.module.css";

export default function Home() {
  const entregados = construidos();
  const plaza = proyecto("plaza-63")!;

  return (
    <>
      <Apertura />
      <Proyectos />
      <Interior />

      <section className={`section section--ink ${h.macro}`} data-tono="oscuro">
        <div className="wrap">
          <div className={h.macroHead}>
            <h2 className={s.titGrande}>Reservas del Manantial</h2>
            <p className="lead muted">
              Los tres conjuntos están uno al lado del otro en El Manantial, al norte de Soledad, cerca del C.C. Nuestro
              Atlántico y del Portal de Soledad de Transmetro. Toca cada conjunto en la foto.
            </p>
          </div>
        </div>
        <div className={h.sangre}><MapaManantial /></div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className={h.macroHead}>
            <h2 className={s.titGrande}>Ya entregados</h2>
            <p className="lead muted">731 viviendas en Soledad, Sabanagrande, Galapa y Santa Marta, más Plaza 63 en etapa comercial.</p>
          </div>
          <Revelar
            items={[
              ...entregados.map((p) => ({ href: `/proyectos/${p.slug}`, titulo: p.corto, detalle: `${p.municipio} · ${p.unidades} ${p.tipo === "VIS" ? "apartamentos" : "casas"}`, img: p.portada })),
              { href: `/proyectos/${plaza.slug}`, titulo: plaza.corto, detalle: "Soledad · 20 locales", img: "/img/hv/plaza63-aereo.webp" },
            ]}
          />
        </div>
      </section>

      <section className="section section--paper">
        <div className="wrap">
          <Revelar
            items={[
              { href: "/simulador", titulo: "Calcula tu cuota", detalle: "Subsidio, crédito y cuota mensual", img: "/img/wp/aqua-living_05.webp" },
              { href: "/comparar", titulo: "Compara proyectos", detalle: "AQUA, La Fontana y Cascada Real", img: "/img/hv/fontana-parque-render.webp" },
              { href: "/como-comprar", titulo: "Cómo comprar", detalle: "De la visita a la entrega", img: "/img/visita-llave.webp" },
            ]}
          />
        </div>
      </section>

      <section className={s.cierre}>
        <video src="/video/sombras.mp4" autoPlay muted loop playsInline aria-hidden />
        <div className={`wrap ${s.cierreTxt}`}>
          <h2>Ven a la<br />sala de ventas</h2>
          <p>Ves los planos, el apartamento modelo y los precios actualizados. Te decimos qué subsidio aplica a tu caso.</p>
          <div className={s.fila}>
            <a href={waLink()} className="btn btn--verde" target="_blank" rel="noopener">Agendar visita por WhatsApp</a>
            <Link href="/contacto" className="link-cota">Cómo llegar</Link>
          </div>
        </div>
      </section>
    </>
  );
}
