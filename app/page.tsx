import Image from "next/image";
import Link from "next/link";
import HeroPlano from "@/components/HeroPlano";
import MapaManantial from "@/components/MapaManantial";
import PlanoExplorer from "@/components/PlanoExplorer";
import Simulador from "@/components/Simulador";
import { Cajetin, CuadroAreas, Faq, Pasos, ProyectoCard } from "@/components/ui";
import { PROYECTOS, TOTALES, construidos, proyecto } from "@/lib/proyectos";
import { ECONOMIA, numero, pesos, waLink } from "@/lib/site";
import { m2Construidos } from "@/lib/proyectos";
import s from "./home.module.css";

export default function Home() {
  const venta = ["aqua", "la-fontana", "cascada-real"].map((x) => proyecto(x)!);
  const vivienda = PROYECTOS.filter((p) => p.tipo !== "Comercial");
  const plaza = proyecto("plaza-63")!;

  return (
    <>
      <HeroPlano />

      {/* A-01 · En venta */}
      <section className="section" id="proyectos">
        <div className="wrap">
          <Cajetin num="A-01" titulo="Proyectos en venta" dato="Reservas del Manantial · Soledad" />
          <div className={s.intro}>
            <h2 className="display d-l" data-reveal>Tres conjuntos,<br />uno al lado del otro</h2>
            <p className="lead muted" data-reveal>
              AQUA, La Fontana y Cascada Real comparten el mismo macroproyecto en El Manantial, el sector de mayor
              crecimiento de Soledad. Elige por área, número de alcobas y zonas comunes.
            </p>
          </div>
          <div className="grid-3">
            {venta.map((p, i) => <ProyectoCard key={p.slug} p={p} n={i + 1} />)}
          </div>
          <div className={s.bandaComparar} data-reveal>
            <p className="display d-s">¿No sabes cuál elegir?</p>
            <Link href="/comparar" className="btn btn--linea">Comparar los tres lado a lado</Link>
          </div>
        </div>
      </section>

      {/* A-02 · Macroproyecto */}
      <section className="section section--ink">
        <div className="wrap">
          <Cajetin num="A-02" titulo="Implantación del macroproyecto" dato="1.200 viviendas en 3 conjuntos" />
          <div className={s.intro}>
            <h2 className="display d-l" data-reveal>Reservas del Manantial,<br />la nueva Soledad</h2>
            <p className="lead muted" data-reveal>
              Tres conjuntos cerrados de vivienda de interés social y una zona comercial, cerca del C.C. Nuestro Atlántico,
              con transporte local e intermunicipal y parques con zonas verdes. Pasa el cursor o toca cada conjunto.
            </p>
          </div>
          <MapaManantial />
        </div>
      </section>

      {/* A-03 · Explorador */}
      <section className="section">
        <div className="wrap">
          <Cajetin num="A-03" titulo="Planta tipo · AQUA" dato="46 m² · 9 espacios" />
          <div className={s.intro}>
            <h2 className="display d-l" data-reveal>Recorre el<br />apartamento</h2>
            <p className="lead muted" data-reveal>
              Este es el plano real de AQUA. Elige un espacio para ver sus medidas y cómo se ve amoblado en los renders del proyecto.
            </p>
          </div>
          <PlanoExplorer />
        </div>
      </section>

      {/* A-04 · Simulador */}
      <section className="section section--paper" id="simulador">
        <div className="wrap">
          <Cajetin num="A-04" titulo="Cálculo de cuota" dato={`SMMLV ${ECONOMIA.anio}: ${pesos(ECONOMIA.smmlv)}`} />
          <div className={s.intro}>
            <h2 className="display d-l" data-reveal>¿Cuánto pagarías<br />al mes?</h2>
            <p className="lead muted" data-reveal>
              Mueve tus ingresos, tu grupo del Sisbén y tu ahorro. Te mostramos cuánto cubre el subsidio, cuánto presta el
              banco y la cuota estimada. Cuando estés listo, envíanos la simulación por WhatsApp.
            </p>
          </div>
          <Simulador />
        </div>
      </section>

      {/* A-05 · Construidos */}
      <section className="section section--ink">
        <div className="wrap">
          <Cajetin num="A-05" titulo="Cuadro de áreas" dato={`${numero(TOTALES.viviendas)} viviendas · 7 proyectos`} />
          <div className={s.intro}>
            <h2 className="display d-l" data-reveal>Ya hay familias<br />viviendo aquí</h2>
            <p className="lead muted" data-reveal>
              Siete proyectos de vivienda en Soledad, Sabanagrande, Galapa y Santa Marta. Cuatro ya están entregados.
            </p>
          </div>
          <CuadroAreas filas={vivienda} totalUnidades={TOTALES.viviendas} totalM2={vivienda.reduce((a, p) => a + m2Construidos(p), 0)} />
          <div className={s.tira}>
            {construidos().map((p) => (
              <Link key={p.slug} href={`/proyectos/${p.slug}`} className={`${s.tiraItem} marco`}>
                <Image src={p.portada} alt={p.nombre} fill sizes="(max-width: 900px) 50vw, 25vw" />
                <span><b>{p.corto}</b><i className="mono">{p.municipio}</i></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* A-06 · Plaza 63 */}
      <section className="section">
        <div className="wrap">
          <Cajetin num="A-06" titulo="Proyecto comercial" dato="Calle 63 · Prolongación Av. Murillo" />
          <div className={s.plaza}>
            <div className={`${s.plazaImg} marco`}>
              <Image src="/img/hv/plaza63-aereo.webp" alt="Vista aérea de Plaza 63" fill sizes="(max-width: 900px) 100vw, 55vw" />
            </div>
            <div className={s.plazaTxt}>
              <span className="sello">Etapa comercial</span>
              <h2 className="display d-l" data-reveal>Plaza 63, centro de conveniencia</h2>
              <p className="muted">{plaza.descripcion[0]}</p>
              <dl className={s.plazaCifras}>
                {plaza.cifras.map((c) => <div key={c.etiqueta}><dt>{c.valor}</dt><dd className="mono">{c.etiqueta}</dd></div>)}
              </dl>
              <div className={s.ctaRow}>
                <Link href="/proyectos/plaza-63" className="btn">Ver Plaza 63</Link>
                <a href={waLink("Hola, quiero información sobre los locales de Plaza 63.")} className="btn btn--linea" target="_blank" rel="noopener">Preguntar por un local</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A-07 · Cómo comprar */}
      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="A-07" titulo="Cómo compras tu vivienda" dato="5 pasos" />
          <h2 className="display d-l" data-reveal style={{ marginBottom: 40 }}>De la visita<br />a las llaves</h2>
          <Pasos />
          <div className={s.faqWrap}>
            <h3 className="display d-m">Preguntas antes de separar</h3>
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
