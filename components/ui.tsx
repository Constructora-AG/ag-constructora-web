import Image from "next/image";
import Link from "next/link";
import { ESTADO_LABEL, m2Construidos, type Proyecto } from "@/lib/proyectos";
import { ECONOMIA, SITE, numero, pesos } from "@/lib/site";
import s from "./ui.module.css";

/** Encabezado de lámina: número de plano, título y un dato verificable. */
export function Cajetin({ num, titulo, dato }: { num: string; titulo: string; dato?: string }) {
  return (
    <div className="cajetin" data-reveal="line">
      <span className="cajetin__num">{num}</span>
      <span className="cajetin__tit">{titulo}</span>
      {dato && <span className="cajetin__dato">{dato}</span>}
    </div>
  );
}

export function Sello({ p }: { p: Proyecto }) {
  const cls = p.estado === "en-obra" ? "sello sello--obra" : p.estado === "entregado" ? "sello sello--entregado" : "sello";
  return <span className={cls}>{ESTADO_LABEL[p.estado]}</span>;
}

export function ProyectoCard({ p, n }: { p: Proyecto; n?: number }) {
  return (
    <article className={s.card} data-reveal>
      <Link href={`/proyectos/${p.slug}`} className={s.cardLink}>
        <div className={`${s.cardImg} marco`}>
          <Image src={p.portada} alt={`${p.nombre}`} fill sizes="(max-width: 900px) 100vw, 33vw" />
          <div className={s.cardSello}><Sello p={p} /></div>
        </div>
        <div className={s.cardBody}>
          <p className="mono cota-txt">
            {n !== undefined && `${String(n).padStart(2, "0")} · `}
            {p.tipo === "Comercial" ? "Comercial" : `${p.tipo} · ${p.municipio}`}
          </p>
          <h3 className="display d-m">{p.corto}</h3>
          <p className={s.resumen}>{p.resumen}</p>
          <dl className={s.mini}>
            {p.areas && <div><dt>Área</dt><dd>{p.areas.map((a) => numero(a, a % 1 ? 2 : 0)).join(" · ")} m²</dd></div>}
            {p.alcobas && <div><dt>Alcobas</dt><dd>{p.alcobas}</dd></div>}
            {p.precioSmmlv && <div><dt>Desde</dt><dd>{pesos(p.precioSmmlv * ECONOMIA.smmlv)}</dd></div>}
          </dl>
          <span className="link-cota">Ver proyecto →</span>
        </div>
      </Link>
    </article>
  );
}

/** Cuadro de áreas: como en un plano, cada proyecto con sus unidades y m². */
export function CuadroAreas({ filas, totalUnidades, totalM2 }: { filas: Proyecto[]; totalUnidades: number; totalM2: number }) {
  return (
    <div className={s.cuadro} role="region" aria-label="Cuadro de áreas de los proyectos" tabIndex={0}>
      <table>
        <caption className="sr-only">Viviendas y metros cuadrados por proyecto</caption>
        <thead>
          <tr>
            <th scope="col">Proyecto</th>
            <th scope="col">Municipio</th>
            <th scope="col">Estado</th>
            <th scope="col" className={s.num}>Viviendas</th>
            <th scope="col" className={s.num}>m² construidos</th>
          </tr>
        </thead>
        <tbody>
          {filas.map((p) => (
            <tr key={p.slug}>
              <th scope="row"><Link href={`/proyectos/${p.slug}`}>{p.nombre}</Link></th>
              <td>{p.municipio}</td>
              <td><Sello p={p} /></td>
              <td className={s.num}>{p.unidades ? numero(p.unidades) : "20 locales"}</td>
              <td className={s.num}>{m2Construidos(p) ? numero(m2Construidos(p)) : "—"}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3}>Total vivienda</th>
            <td className={s.num}>{numero(totalUnidades)}</td>
            <td className={s.num}>{numero(totalM2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export const PASOS = [
  {
    t: "Visita a la sala de ventas",
    d: "Ves planos, precios actualizados y el subsidio que aplica a tu caso. Te preguntamos si eres empleado, independiente o pensionado, tu rango de ingresos y si ya tienes un crédito aprobado.",
  },
  {
    t: "Subsidio Mi Casa Ya",
    d: "Revisa tu postulación en Mi Casa Ya de Minvivienda y tu grupo en el Sisbén. Si estás afiliado a una caja de compensación, también puedes sumar su subsidio.",
    links: [
      { l: "Mi Casa Ya ↗", h: SITE.miCasaYa },
      { l: "Consultar Sisbén ↗", h: SITE.sisben },
    ],
  },
  {
    t: "Crédito",
    d: "Si ya tienes un crédito aprobado, cuéntanoslo al agendar la visita. Si está en trámite, también lo tenemos en cuenta.",
  },
  {
    t: "Separación",
    d: "Conoce tu apartamento antes de separarlo. El proceso completo está en el ABC de la compra.",
    links: [{ l: "ABC de la compra (PDF) ↗", h: SITE.abcCompra }],
  },
  {
    t: "Seguimiento y entrega",
    d: "Después de comprar, sigues tu proceso en el Portal clientes de AG Constructora hasta el día de la entrega.",
    links: [{ l: "Portal clientes ↗", h: SITE.portalClientes }],
  },
];

export const FAQ = [
  {
    q: "¿Cuál es la diferencia entre VIP y VIS?",
    a: "La vivienda de interés prioritario (VIP) tiene un tope de precio más bajo que la de interés social (VIS). AQUA es VIP; La Fontana y Cascada Real son VIS.",
  },
  {
    q: "¿Cómo sé si me sale el subsidio?",
    a: "Revisa tu postulación en Mi Casa Ya de Minvivienda y tu grupo en el Sisbén. Con el simulador de esta página puedes ver un estimado según tus ingresos y tu grupo.",
  },
  {
    q: "¿Qué me preguntan en la visita?",
    a: "Si eres empleado, independiente o pensionado, tu rango de ingresos y si ya tienes un crédito aprobado.",
  },
  {
    q: "¿Puedo usar mis cesantías?",
    a: "Sí. Las cesantías se suman a tu ahorro para completar la cuota inicial. En el simulador inclúyelas en «Ahorro y cesantías».",
  },
  {
    q: "¿Dónde sigo mi proceso después de comprar?",
    a: "En el Portal clientes de AG Constructora.",
  },
];

export function Pasos() {
  return (
    <ol className={s.pasos}>
      {PASOS.map((p, i) => (
        <li key={p.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
          <span className={s.pasoN}>{i + 1}.0</span>
          <h3 className="display d-s">{p.t}</h3>
          <p>{p.d}</p>
          {p.links && (
            <div className={s.pasoLinks}>
              {p.links.map((l) => (
                <a key={l.h} href={l.h} target="_blank" rel="noopener" className="link-cota">{l.l}</a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

export function Faq() {
  return (
    <div className={s.faq}>
      {FAQ.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PageHead({ num, titulo, dato, h1, lead, children }: { num: string; titulo: string; dato?: string; h1: React.ReactNode; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className={s.head}>
      <div className="wrap">
        <Cajetin num={num} titulo={titulo} dato={dato} />
        <div className={s.headGrid}>
          <h1 className="display d-xl">{h1}</h1>
          {lead && <div className={s.headLead}>{typeof lead === "string" ? <p className="lead">{lead}</p> : lead}{children}</div>}
        </div>
      </div>
    </section>
  );
}
