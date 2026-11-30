import type { Metadata } from "next";
import Image from "next/image";
import { Cajetin, PageHead } from "@/components/ui";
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
        num="N-01"
        titulo="Quiénes somos"
        dato={`${numero(TOTALES.viviendas)} viviendas · ${TOTALES.municipios} municipios`}
        h1={<>Construimos para todos los niveles</>}
        lead="AG Constructora pertenece a un grupo familiar con experiencia en distintos sectores de la economía del país. Diseñamos, planeamos y construimos nuestros proyectos en la región Caribe."
      />

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className={s.dos}>
            <div className={`${s.foto} marco`}>
              <Image src="/img/hv/equipo-obra.webp" alt="Equipo de AG Constructora en obra" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="stack" style={{ ["--gap" as string]: "28px" }}>
              <div>
                <p className="mono cota-txt">Misión</p>
                <p className="lead">Desarrollar proyectos inmobiliarios con estándares de calidad en materiales y acabados, que respondan a las necesidades y expectativas de nuestros clientes.</p>
              </div>
              <div>
                <p className="mono cota-txt">Visión</p>
                <p className="lead">Aumentar el número de proyectos y, en diez años, ser reconocidos como una de las mejores constructoras de la región Caribe, generando progreso y desarrollo.</p>
              </div>
              <p className="muted">Nos acompañan profesionales con amplia trayectoria en la construcción de la región, que han aportado al desarrollo de la ciudad.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ink">
        <div className="wrap">
          <Cajetin num="N-02" titulo="Valores" dato={`${VALORES.length} principios`} />
          <ul className={s.valores}>
            {VALORES.map(([t, d]) => (
              <li key={t} data-reveal>
                <h3 className="display d-s">{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="N-03" titulo="Servicios" dato="Del plano a la entrega" />
          <ul className={s.servicios}>
            {SERVICIOS.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="N-04" titulo="Experiencia en servicios" dato="Triple A · 2026" />
          <h2 className="display d-l" style={{ marginBottom: 32 }}>Cuatro contratos<br />con Triple A</h2>
          <div className={s.contratos}>
            {TRIPLE_A.map((t, i) => <div key={t}><span>Contrato {i + 1}</span>{t}</div>)}
          </div>
        </div>
      </section>
    </>
  );
}
