import Image from "next/image";
import Lugares from "@/components/Lugares";
import PasosCompra from "@/components/PasosCompra";
import PlanoReal from "@/components/PlanoReal";
import { Cab, Flecha, ProyectoCard, Script } from "@/components/ui";
import { proyecto } from "@/lib/proyectos";
import s from "./home.module.css";

export default function Home() {
  const aqua = proyecto("aqua")!;
  const fontana = proyecto("la-fontana")!;
  const cascada = proyecto("cascada-real")!;

  return (
    <>
      <section className={s.hero} data-hero aria-labelledby="hero-h">
        <div className={s.heroFoto}>
          <Image src="/img/hv/portal-torres.webp" alt="Torres de Portal de Soledad, proyecto entregado por AG Constructora" fill priority sizes="100vw" />
        </div>
        <div className={s.heroEjes} aria-hidden><i /><i /></div>
        <div className={s.heroTxt}>
          <h1 id="hero-h" className={s.entra}>Construimos <Script>hogares</Script> en el Caribe</h1>
          <p className={`${s.dato} ${s.entra}`}>1.931 viviendas en siete proyectos del Atlántico y el Magdalena. Hoy vendemos en Reservas del Manantial, Soledad.</p>
          <Flecha href="#proyectos" className={s.entra} claro>¿Qué proyecto quieres conocer?</Flecha>
        </div>
        <span className={s.scroll} aria-hidden>Desliza</span>
      </section>

      <section className="section" id="proyectos">
        <div className="wrap">
          <Cab eyebrow="En venta" titulo="Tres conjuntos en Reservas del Manantial" lado={<Flecha href="/comparar">Compararlos</Flecha>} />
          <div className={s.proyectos}>
            <ProyectoCard p={aqua} grande img="/img/hv/aqua-aereo-render.webp" />
            <div className={s.lado}>
              <ProyectoCard p={fontana} />
              <ProyectoCard p={cascada} />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="lugares">
        <div className="wrap">
          <Cab eyebrow="Dónde construimos" titulo="Nuestra obra en tu municipio" />
          <Lugares />
        </div>
      </section>

      <section className="section" id="comprar">
        <div className="wrap">
          <Cab eyebrow="Cómo comprar" titulo="De la visita a las llaves, en cinco pasos" lado={<Flecha href="/simulador">Simular mi cuota</Flecha>} />
          <PasosCompra />
        </div>
      </section>

      <section className="section" id="apartamento">
        <div className="wrap">
          <Cab eyebrow="El apartamento" titulo="Recorre el plano real de AQUA, 46 m²" />
          <PlanoReal />
        </div>
      </section>

      <section className="section" id="nosotros">
        <div className="wrap">
          <div className={s.nosotros}>
            <div className={s.nosotrosFoto} data-reveal>
              <Image src="/img/hv/equipo-obra.webp" alt="Equipo de AG Constructora en obra" fill sizes="(max-width: 1100px) 100vw, 50vw" />
            </div>
            <div className={s.nosotrosTxt} data-reveal>
              <div>
                <p className="eyebrow">Nosotros</p>
                <h2 className="titulo">Una constructora familiar del Atlántico</h2>
              </div>
              <p className="cuerpo">Diseñamos, construimos y vendemos nuestros proyectos. Ya entregamos Portal de Soledad, San Antonio, Casa Grande y Las Acacias.</p>
              <dl className={s.cifras}>
                <div><dt>731</dt><dd>viviendas entregadas</dd></div>
                <div><dt>4</dt><dd>municipios</dd></div>
                <div><dt>90.469 m²</dt><dd>construidos</dd></div>
              </dl>
              <Flecha href="/nosotros">Conocer AG Constructora</Flecha>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
