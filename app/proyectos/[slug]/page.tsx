import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Galeria from "@/components/Galeria";
import MapaManantial from "@/components/MapaManantial";
import PlanoExplorer from "@/components/PlanoExplorer";
import Tipologias from "@/components/Tipologias";
import { Cajetin, ProyectoCard, Sello } from "@/components/ui";
import { PROYECTOS, proyecto } from "@/lib/proyectos";
import { ECONOMIA, pesos, waLink } from "@/lib/site";
import s from "./proyecto.module.css";

export function generateStaticParams() {
  return PROYECTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = proyecto(slug);
  if (!p) return {};
  return {
    title: `${p.nombre} · ${p.tipo === "Comercial" ? "Locales" : `Vivienda ${p.tipo}`} en ${p.municipio}`,
    description: `${p.resumen} ${p.descripcion[0]}`.slice(0, 158),
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: { images: [p.portada] },
  };
}

export default async function ProyectoPage({ params }: PageProps<"/proyectos/[slug]">) {
  const { slug } = await params;
  const p = proyecto(slug);
  if (!p) notFound();

  const otros = PROYECTOS.filter((x) => x.slug !== p.slug && x.estado !== "entregado").slice(0, 3);
  const vende = p.estado === "en-venta" || p.estado === "en-obra" || p.estado === "comercial";
  const msg = p.tipo === "Comercial"
    ? `Hola, quiero información sobre los locales de ${p.nombre}.`
    : `Hola, quiero agendar una visita para conocer ${p.nombre}.`;

  return (
    <>
      <section className={s.hero}>
        <div className={s.heroImg}>
          <Image src={p.portada} alt={p.nombre} fill priority sizes="100vw" />
        </div>
        <div className={`wrap ${s.heroTxt}`}>
          <Sello p={p} />
          <h1 className="display d-xl">{p.nombre}</h1>
          <p className="lead">{p.resumen}</p>
        </div>
      </section>

      <section className={s.barra}>
        <div className={`wrap ${s.barraGrid}`}>
          <dl className={s.cifras}>
            {p.cifras.map((c) => (
              <div key={c.etiqueta}><dt>{c.valor}</dt><dd>{c.etiqueta}</dd></div>
            ))}
          </dl>
          <div className={s.accion}>
            {p.precioSmmlv && (
              <p className={s.precio}>
                Desde <strong>{pesos(p.precioSmmlv * ECONOMIA.smmlv)}</strong>
                <span>{p.precioSmmlv} salarios mínimos de {ECONOMIA.anio}</span>
              </p>
            )}
            <div className={s.ctas}>
              {vende ? (
                <a href={waLink(msg)} className="btn btn--verde" target="_blank" rel="noopener">Agendar visita</a>
              ) : (
                <Link href="/proyectos" className="btn btn--verde">Ver proyectos en venta</Link>
              )}
              {p.precioSmmlv && <Link href={`/simulador?p=${p.slug}`} className="btn btn--linea">Simular mi cuota</Link>}
              {p.brochure && <a href={p.brochure} className="link-cota" target="_blank" rel="noopener">Descargar brochure (PDF)</a>}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="01" titulo="Sobre el proyecto" dato={p.rol ?? p.torres} />
          <div className={s.memoria}>
            <div className={s.texto}>
              {p.descripcion.map((d) => <p key={d} data-reveal>{d}</p>)}
            </div>
            {p.amenidades.length > 0 && (
              <div className={s.leyenda} data-reveal>
                <h3 className="display d-s">{p.tipo === "Comercial" ? "Características" : `${p.amenidades.length} zonas comunes`}</h3>
                <ul>{p.amenidades.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {p.slug === "aqua" && (
        <section className="section section--tight">
          <div className="wrap">
            <Cajetin num="02" titulo="Planta tipo" dato="Toca un espacio para verlo amoblado" />
            <PlanoExplorer />
          </div>
        </section>
      )}

      {p.tipologias.length > 0 && p.slug !== "aqua" && (
        <section className="section section--tight">
          <div className="wrap">
            <Cajetin num="02" titulo={p.tipologias.length === 1 ? "El apartamento" : "Tipos de apartamento"} />
            <Tipologias tipos={p.tipologias} />
          </div>
        </section>
      )}

      {p.galeria.length > 0 && (
        <section className="section section--tight">
          <div className="wrap">
            <Cajetin num="03" titulo="Galería" />
            <Galeria fotos={p.galeria} nombre={p.nombre} />
            {p.video && (
              <div className={s.video} data-reveal>
                <video src={p.video} muted loop playsInline autoPlay controls aria-label={`Recorrido en video de ${p.nombre}`} />
              </div>
            )}
          </div>
        </section>
      )}

      {p.macro ? (
        <section className="section section--ink">
          <div className="wrap">
            <Cajetin num="04" titulo="Ubicación" dato="Reservas del Manantial, Soledad" />
            <MapaManantial />
          </div>
        </section>
      ) : p.mapa ? (
        <section className="section section--tight">
          <div className="wrap">
            <Cajetin num="04" titulo="Ubicación" dato={p.municipio} />
            <div className={`${s.mapa} marco`}>
              <Image src={p.mapa} alt={`Mapa de ubicación de ${p.nombre}`} fill sizes="100vw" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="05" titulo={p.estado === "entregado" ? "Proyectos en venta" : "Otros proyectos"} />
          <div className="grid-3">
            {otros.map((o) => <ProyectoCard key={o.slug} p={o} />)}
          </div>
        </div>
      </section>
    </>
  );
}
