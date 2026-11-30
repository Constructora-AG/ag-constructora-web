import type { Metadata } from "next";
import Image from "next/image";
import { Cab, PageHead } from "@/components/ui";
import { TOTALES } from "@/lib/proyectos";
import { numero } from "@/lib/site";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "AG Constructora es un grupo familiar que diseña, construye y vende proyectos inmobiliarios en la región Caribe: 1.931 viviendas en siete proyectos.",
  alternates: { canonical: "/nosotros" },
};

const VALORES = [
  ["Integridad", "Actuar conforme a lo que se piensa y se dice, cumplir los compromisos y responder por los objetivos."],
  ["Calidad", "Ofrecer inmuebles que cumplen con los requisitos del cliente."],
  ["Seguridad", "Generar un vínculo de confianza: que nuestros clientes sepan que sus necesidades serán atendidas."],
  ["Compromiso", "Cumplir con el trabajo dentro del tiempo estipulado para ello."],
  ["Innovación", "Mejorar y buscar soluciones a nuevas exigencias."],
  ["Desarrollo humano", "El crecimiento personal y profesional de cada persona del equipo."],
  ["Excelencia", "Hacer las cosas de manera eficaz y eficiente."],
];

const SERVICIOS = [
  "Diseño residencial, urbano, campestre, comercial e industrial",
  "Construcción de infraestructura, urbanismo y vivienda",
  "Estructuración y consultoría de proyectos",
  "Diseño, gestión y gerencia de proyectos",
  "Servicios de inversión",
  "Asesoría técnica e interventoría",
  "Presupuestos",
  "Rehabilitación de edificaciones",
  "Reformas integrales",
  "Estudios de factibilidad",
];

const TRIPLE_A = [
  "Alquiler de maquinaria pesada",
  "Transporte de residuos en volquetas",
  "Transporte de equipos y maquinaria",
  "Recolección, transporte y disposición final de residuos sólidos",
];

export default function Nosotros() {
  return (
    <>
      <PageHead
        eyebrow={`${numero(TOTALES.viviendas)} viviendas · ${TOTALES.municipios} municipios`}
        h1="Una constructora familiar del Atlántico"
        lead="AG Constructora pertenece a un grupo familiar con experiencia en distintos sectores de la economía del país. Diseñamos, planeamos y construimos nuestros proyectos en la región Caribe."
        foto="/img/hv/equipo-obra.webp"
        fotoAlt="Equipo de AG Constructora en obra"
      />

      <section className="section">
        <div className="wrap">
          <div className={s.mision}>
            <div className={s.misionFoto} data-reveal>
              <Image src="/img/hv/sanantonio-aereo-2.webp" alt="Urbanización San Antonio en Sabanagrande, entregada por AG Constructora" fill sizes="(max-width: 1100px) 100vw, 50vw" />
            </div>
            <div className={s.misionTxt} data-reveal>
              <div>
                <p className="eyebrow">Misión</p>
                <p className={s.grande}>Desarrollar proyectos inmobiliarios con estándares de calidad en materiales y acabados, que respondan a las necesidades y expectativas de nuestros clientes.</p>
              </div>
              <div>
                <p className="eyebrow">Visión</p>
                <p className={s.grande}>Aumentar el número de proyectos y, en diez años, ser reconocidos como una de las mejores constructoras de la región Caribe, generando progreso y desarrollo.</p>
              </div>
              <p className="muted">Nos acompañan profesionales con amplia trayectoria en la construcción de la región, que han aportado al desarrollo de la ciudad.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <Cab eyebrow="Valores" titulo="Lo que nos exigimos en cada obra" />
          <ul className={s.valores}>
            {VALORES.map(([t, d]) => (
              <li key={t} data-reveal>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Servicios" titulo="Del plano a la entrega" />
          <ul className={`${s.servicios} desde-eje`} data-reveal>
            {SERVICIOS.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Triple A · 2026" titulo="Contratos de servicios en curso" />
          <div className={s.contratos} data-reveal>
            {TRIPLE_A.map((t) => <div key={t}>{t}</div>)}
          </div>
        </div>
      </section>
    </>
  );
}
