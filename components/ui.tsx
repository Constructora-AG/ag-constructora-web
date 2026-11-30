import Image from "next/image";
import Link from "next/link";
import { ESTADO_LABEL, m2Construidos, type Proyecto } from "@/lib/proyectos";
import { ECONOMIA, SITE, numero, pesos } from "@/lib/site";
import s from "./ui.module.css";

/** Flecha larga: el enlace de acción del sitio. Abre en otra pestaña si es externo o un PDF. */
export function Flecha({ href, children, claro, className = "" }: { href: string; children: React.ReactNode; claro?: boolean; className?: string }) {
  const cls = `flecha ${claro ? "flecha--claro" : ""} ${className}`;
  const svg = (
    <svg viewBox="0 0 36 12" aria-hidden>
      <path d="M0 6h34M28 1l6 5-6 5" />
    </svg>
  );
  if (/^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf")) {
    return <a className={cls} href={href} target="_blank" rel="noopener">{children} {svg}</a>;
  }
  return <Link className={cls} href={href}>{children} {svg}</Link>;
}

/** Palabra escrita a mano con su trazo verde. Una por página, como mucho. */
export function Script({ children }: { children: React.ReactNode }) {
  return (
    <span className="script">
      {children}
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden>
        <path d="M4 26 C 70 10, 150 8, 296 18" />
      </svg>
    </span>
  );
}

/** Cabecera de sección: rótulo antes del primer eje, título después. */
export function Cab({ eyebrow, titulo, sub, lado, as = "h2", parrafo }: { eyebrow?: string; titulo: React.ReactNode; sub?: React.ReactNode; lado?: React.ReactNode; as?: "h1" | "h2"; parrafo?: boolean }) {
  const H = as;
  return (
    <div className="cab" data-reveal>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : <span />}
      <H className={`titulo ${parrafo ? "titulo--parrafo" : ""}`}>{titulo}</H>
      {lado && <div className="cab__lado">{lado}</div>}
      {sub && <p className="cab__sub">{sub}</p>}
    </div>
  );
}

export function Sello({ p }: { p: Proyecto }) {
  const cls = p.estado === "en-obra" ? "sello sello--obra" : p.estado === "entregado" ? "sello sello--entregado" : "sello";
  const tipo = p.tipo === "Comercial" ? "Locales" : p.tipo;
  return <span className={cls}>{tipo} · {ESTADO_LABEL[p.estado]}</span>;
}

/** Dato corto de un proyecto para las tarjetas. */
export function datosProyecto(p: Proyecto) {
  if (p.tipo === "Comercial") return p.resumen;
  const partes = [
    p.unidades ? `${numero(p.unidades)} ${p.municipio === "Soledad" ? "apartamentos" : "casas"}` : null,
    p.areas ? `${p.areas.map((a) => numero(a, a % 1 ? 2 : 0)).join(" y ")} m²` : null,
    p.precioSmmlv && p.estado !== "entregado" ? `desde ${pesos(p.precioSmmlv * ECONOMIA.smmlv)}` : p.municipio,
  ];
  return partes.filter(Boolean).join(" · ");
}

export function ProyectoCard({ p, grande, img }: { p: Proyecto; grande?: boolean; img?: string }) {
  return (
    <Link href={`/proyectos/${p.slug}`} className={`${s.card} ${grande ? s.grande : ""}`} data-reveal>
      <span className={s.cardImg}>
        <Image src={img ?? p.portada} alt={p.nombre} fill sizes={grande ? "(max-width: 1100px) 100vw, 55vw" : "(max-width: 900px) 100vw, 33vw"} />
      </span>
      <Sello p={p} />
      <h3 className={s.nombre}>{p.nombre}</h3>
      <p className={s.datos}>{datosProyecto(p)}</p>
      <span className="flecha">
        Ver {p.corto}
        <svg viewBox="0 0 36 12" aria-hidden><path d="M0 6h34M28 1l6 5-6 5" /></svg>
      </span>
    </Link>
  );
}

/** Cuadro de áreas: cada proyecto con sus unidades y m². */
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
              <td>{ESTADO_LABEL[p.estado]}</td>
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
    corto: "Visita",
    t: "Visita la sala de ventas",
    d: "Ves los planos, el apartamento modelo y los precios del día. Te preguntamos si eres empleado, independiente o pensionado, tu rango de ingresos y si ya tienes un crédito aprobado.",
    foto: "/img/wp/aqua-living_08.webp",
    alt: "Sala del apartamento modelo de AQUA",
  },
  {
    corto: "Subsidio",
    t: "Revisa tu subsidio",
    d: `Con Sisbén IV entre A1 y C8, Mi Casa Ya da hasta ${ECONOMIA.subsidio.sisbenAltoSmmlv} salarios mínimos; entre C9 y D20, hasta ${ECONOMIA.subsidio.sisbenMedioSmmlv}. Si estás afiliado a una caja de compensación, su subsidio puede sumar.`,
    foto: "/img/wp/fontana-torre-11.webp",
    alt: "Sala y comedor del apartamento modelo de La Fontana",
    links: [
      { l: "Mi Casa Ya", h: SITE.miCasaYa },
      { l: "Consultar Sisbén", h: SITE.sisben },
    ],
  },
  {
    corto: "Crédito",
    t: "Asegura el crédito",
    d: "Si ya tienes un crédito aprobado, cuéntanoslo al agendar la visita. Si está en trámite, también lo tenemos en cuenta. Puedes sumar tus cesantías a la cuota inicial.",
    foto: "/img/wp/aqua-living_05.webp",
    alt: "Comedor y cocina de AQUA",
  },
  {
    corto: "Separación",
    t: "Separa tu apartamento",
    d: "Conoce tu apartamento, elige torre y piso y firma la separación. El paso a paso completo está en el ABC de la compra.",
    foto: "/img/wp/aqua-bedroom_03_01.webp",
    alt: "Alcoba principal de AQUA",
    links: [{ l: "ABC de la compra (PDF)", h: SITE.abcCompra }],
  },
  {
    corto: "Entrega",
    t: "Recibe tus llaves",
    d: "Después de comprar sigues tu proceso en el Portal clientes de AG Constructora hasta el día de la entrega.",
    foto: "/img/visita-llave.webp",
    alt: "Entrega de llaves de un apartamento",
    links: [{ l: "Portal clientes", h: SITE.portalClientes }],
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

/**
 * Cabecera de página: bloque oscuro con la obra de fondo (si hay foto),
 * el texto arranca en el primer eje. El encabezado se vuelve blanco al pasarla.
 */
export function PageHead({ eyebrow, h1, lead, foto, fotoAlt = "", children }: { eyebrow?: string; h1: React.ReactNode; lead?: React.ReactNode; foto?: string; fotoAlt?: string; children?: React.ReactNode }) {
  return (
    <section className={`${s.head} ${foto ? s.conFoto : ""}`} data-hero>
      {foto && (
        <div className={s.headFoto}>
          <Image src={foto} alt={fotoAlt} fill priority sizes="100vw" />
        </div>
      )}
      <div className={s.headEjes} aria-hidden><i /><i /></div>
      <div className={s.headTxt}>
        {eyebrow && <p className={`eyebrow ${s.entra}`}>{eyebrow}</p>}
        <h1 className={s.entra}>{h1}</h1>
        {lead && <div className={`${s.headLead} ${s.entra}`}>{typeof lead === "string" ? <p>{lead}</p> : lead}</div>}
        {children && <div className={`${s.headAcc} ${s.entra}`}>{children}</div>}
      </div>
    </section>
  );
}

/** Compatibilidad: cabecera simple de sección. */
export function Cajetin({ titulo, dato }: { num?: string; titulo: string; dato?: string }) {
  return <Cab eyebrow={dato} titulo={titulo} />;
}
