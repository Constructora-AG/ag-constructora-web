import Image from "next/image";
import Link from "next/link";
import HeroPlano from "@/components/HeroPlano";
import MapaManantial from "@/components/MapaManantial";
import PlanoExplorer from "@/components/PlanoExplorer";
import Simulador from "@/components/Simulador";
import { CuadroAreas, Faq, Pasos, Sello } from "@/components/ui";
import { PROYECTOS, TOTALES, construidos, m2Construidos, proyecto } from "@/lib/proyectos";
import { ECONOMIA, numero, pesos, waLink } from "@/lib/site";
import s from "./home.module.css";

export default function Home() {
  const venta = ["aqua", "la-fontana", "cascada-real"].map((x) => proyecto(x)!);
  const vivienda = PROYECTOS.filter((p) => p.tipo !== "Comercial");
  const entregados = construidos();
  const plaza = proyecto("plaza-63")!;

  return (
    <>
      <HeroPlano />

      {/* Proyectos en venta: filas alternadas, la foto manda */}
      <section className="section" id="proyectos">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display d-l">Proyectos en venta</h2>
            <Link href="/comparar" className="link-cota">Compararlos lado a lado</Link>
          </div>
          <div className={s.filas}>
            {venta.map((p) => (
              <article key={p.slug} className={s.fila} data-reveal>
                <Link href={`/proyectos/${p.slug}`} className={s.filaImg} aria-label={`Ver ${p.nombre}`}>
                  <Image src={p.portada} alt={p.nombre} fill sizes="(max-width: 900px) 100vw, 58vw" />
                </Link>
                <div className={s.filaTxt}>
                  <Sello p={p} />
                  <h3 className="display d-l"><Link href={`/proyectos/${p.slug}`}>{p.nombre}</Link></h3>
                  <p className="muted">{p.descripcion[0]}</p>
                  <dl className={s.datos}>
                    <div><dt>Área</dt><dd className="medida">{p.areas?.map((a) => numero(a, a % 1 ? 2 : 0)).join(" y ")} m²</dd></div>
                    <div><dt>Alcobas</dt><dd>{p.alcobas}</dd></div>
                    <div><dt>Apartamentos</dt><dd>{p.unidades}</dd></div>
                    <div><dt>Precio</dt><dd>{p.precioSmmlv ? `desde ${pesos(p.precioSmmlv * ECONOMIA.smmlv)}` : "consultar"}</dd></div>
                  </dl>
                  <Link href={`/proyectos/${p.slug}`} className="link-cota">Ver {p.corto}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Macroproyecto: foto aérea a sangre */}
      <section className={`section section--ink ${s.macro}`}>
        <div className="wrap">
          <div className={s.macroHead}>
            <h2 className="display d-l">Reservas del Manantial</h2>
            <p className="lead muted">
              Los tres conjuntos están uno al lado del otro en El Manantial, al norte de Soledad, cerca del C.C. Nuestro
              Atlántico y del Portal de Soledad de Transmetro. Toca cada conjunto en la foto.
            </p>
          </div>
        </div>
        <div className={s.sangre}>
          <MapaManantial />
        </div>
      </section>

      {/* Planta tipo */}
      <section className="section">
        <div className="wrap">
          <div className={s.macroHead}>
            <h2 className="display d-l">Así es un apartamento de AQUA</h2>
            <p className="lead muted">
              El plano real, con las medidas de cada espacio. Elige la sala, la cocina o una alcoba para ver cómo se ve
              amoblada.
            </p>
          </div>
          <PlanoExplorer />
        </div>
      </section>

      {/* Simulador */}
      <section className="section section--paper" id="simulador">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display d-l">Calcula tu cuota</h2>
            <span>Con el salario mínimo {ECONOMIA.anio}: {pesos(ECONOMIA.smmlv)}</span>
          </div>
          <Simulador />
        </div>
      </section>

      {/* Entregados */}
      <section className="section">
        <div className="wrap">
          <div className={s.entregadosHead}>
            <h2 className="display d-l">Proyectos entregados</h2>
            <p className="lead muted">
              {numero(entregados.reduce((a, p) => a + (p.unidades ?? 0), 0))} viviendas entregadas en Soledad, Sabanagrande,
              Galapa y Santa Marta.
            </p>
          </div>
        </div>
        <div className={s.tira}>
          {entregados.map((p) => (
            <Link key={p.slug} href={`/proyectos/${p.slug}`} className={s.tiraItem}>
              <span className={s.tiraImg}><Image src={p.portada} alt={p.nombre} fill sizes="(max-width: 900px) 80vw, 25vw" /></span>
              <b>{p.corto}</b>
              <span className="mono">{p.municipio} · {p.unidades} {p.tipo === "VIS" ? "apartamentos" : "casas"}</span>
            </Link>
          ))}
        </div>
        <div className="wrap">
          <details className={s.cuadroDet}>
            <summary>Ver las {numero(TOTALES.viviendas)} viviendas proyecto por proyecto</summary>
            <CuadroAreas filas={vivienda} totalUnidades={TOTALES.viviendas} totalM2={vivienda.reduce((a, p) => a + m2Construidos(p), 0)} />
          </details>
        </div>
      </section>

      {/* Plaza 63: foto a sangre, texto debajo */}
      <section className={s.plaza}>
        <div className={s.plazaImg}>
          <Image src="/img/hv/plaza63-aereo.webp" alt="Vista aérea de Plaza 63 en la Calle 63 de Soledad" fill sizes="100vw" />
        </div>
        <div className="wrap">
          <div className={s.plazaTxt}>
            <div>
              <Sello p={plaza} />
              <h2 className="display d-l">Plaza 63</h2>
            </div>
            <div>
              <p className="lead">{plaza.descripcion[0]}</p>
              <p className="muted">20 locales, 3 islas, cajero y estación de servicio Primax, con D1 como almacén ancla.</p>
              <div className={s.ctaRow}>
                <Link href="/proyectos/plaza-63" className="btn">Ver Plaza 63</Link>
                <a href={waLink("Hola, quiero información sobre los locales de Plaza 63.")} className="btn btn--linea" target="_blank" rel="noopener">Preguntar por un local</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo comprar */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display d-l">Cómo comprar</h2>
            <Link href="/como-comprar" className="link-cota">Guía completa</Link>
          </div>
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
