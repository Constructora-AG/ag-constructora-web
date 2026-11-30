import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Galeria from "@/components/Galeria";
import MapaManantial from "@/components/MapaManantial";
import PlanoReal from "@/components/PlanoReal";
import Tipologias from "@/components/Tipologias";
import { Cab, Flecha, PageHead, ProyectoCard } from "@/components/ui";
import { ESTADO_LABEL, PROYECTOS, proyecto } from "@/lib/proyectos";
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
  const vende = p.estado !== "entregado";
  const msg = p.tipo === "Comercial"
    ? `Hola, quiero información sobre los locales de ${p.nombre}.`
    : `Hola, quiero agendar una visita para conocer ${p.nombre}.`;
  const eyebrow = `${p.tipo === "Comercial" ? "Comercial" : `Vivienda ${p.tipo}`} · ${ESTADO_LABEL[p.estado]} · ${p.municipio}`;

  return (
    <>
      <PageHead eyebrow={eyebrow} h1={p.nombre} lead={p.resumen} foto={p.portada} fotoAlt={p.nombre}>
        {vende ? <Flecha href={waLink(msg)} claro>{p.tipo === "Comercial" ? "Preguntar por un local" : "Agendar visita"}</Flecha> : <Flecha href="/proyectos" claro>Ver proyectos en venta</Flecha>}
        {p.brochure && <Flecha href={p.brochure} claro>Brochure (PDF)</Flecha>}
      </PageHead>

      {/* Cifras en celdas, divididas por líneas como el encabezado */}
      <section className={s.cifras} aria-label="Cifras del proyecto">
        <dl className={s.cifrasIn}>
          {p.cifras.map((c) => (
            <div key={c.etiqueta}><dt>{c.valor}</dt><dd>{c.etiqueta}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow={p.rol ?? "El proyecto"} titulo={p.descripcion[0]} parrafo />
          <div className={s.memoria}>
            <div className={s.texto} data-reveal>
              {p.descripcion.slice(1).map((d) => <p key={d}>{d}</p>)}
              {p.precioSmmlv && vende && (
                <div className={s.precio}>
                  <p className="eyebrow">Precio de referencia</p>
                  <p className={s.precioN}>Desde {pesos(p.precioSmmlv * ECONOMIA.smmlv)}</p>
                  <p className="muted">{p.precioSmmlv} salarios mínimos de {ECONOMIA.anio}. Confirma el precio del día en la sala de ventas.</p>
                  <Flecha href={`/simulador?p=${p.slug}`}>Simular mi cuota</Flecha>
                </div>
              )}
            </div>
            {p.amenidades.length > 0 && (
              <div className={s.leyenda} data-reveal>
                <p className="eyebrow">{p.tipo === "Comercial" ? "Características" : `${p.amenidades.length} zonas comunes`}</p>
                <ul>{p.amenidades.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {p.slug === "aqua" && (
        <section className="section">
          <div className="wrap">
            <Cab eyebrow="El apartamento" titulo="El plano real, espacio por espacio" />
            <PlanoReal />
          </div>
        </section>
      )}

      {p.tipologias.length > 0 && p.slug !== "aqua" && (
        <section className="section">
          <div className="wrap">
            <Cab eyebrow="El apartamento" titulo={p.tipologias.length === 1 ? "Así es por dentro" : `${p.tipologias.length} tipos de apartamento`} />
            <Tipologias tipos={p.tipologias} />
          </div>
        </section>
      )}

      {p.galeria.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Cab eyebrow="Galería" titulo={`${p.corto} en fotos`} />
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
        <section className="section">
          <div className="wrap">
            <Cab eyebrow="Ubicación" titulo="Reservas del Manantial, al norte de Soledad" />
            <MapaManantial inicial={p.slug} />
          </div>
        </section>
      ) : p.mapa ? (
        <section className="section">
          <div className="wrap">
            <Cab eyebrow="Ubicación" titulo={`${p.corto} en ${p.municipio}`} />
            <div className={s.mapa} data-reveal>
              <Image src={p.mapa} alt={`Mapa de ubicación de ${p.nombre}`} fill sizes="100vw" />
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="wrap">
          <Cab eyebrow={p.estado === "entregado" ? "En venta hoy" : "También en venta"} titulo={p.estado === "entregado" ? "Proyectos que puedes comprar" : "Otros proyectos"} />
          <div className="grid-3">
            {otros.map((o) => <ProyectoCard key={o.slug} p={o} />)}
          </div>
        </div>
      </section>
    </>
  );
}
