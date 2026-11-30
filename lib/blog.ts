import { ECONOMIA, SITE } from "./site";

export type Bloque = { h?: string; p?: string; lista?: string[] };

export interface Post {
  slug: string;
  titulo: string;
  resumen: string;
  fecha: string; // ISO
  imagen: string;
  categoria: "Subsidios" | "Proceso" | "Sala de ventas";
  cuerpo: Bloque[];
}

const S = ECONOMIA.subsidio;

export const POSTS: Post[] = [
  {
    slug: "requisitos-subsidio-mi-casa-ya",
    titulo: "Requisitos para acceder al subsidio Mi Casa Ya",
    resumen: "Quién puede postularse, cuánto da según tu grupo del Sisbén y cómo sumarlo al subsidio de tu caja de compensación.",
    fecha: "2026-11-30",
    imagen: "/img/wp/2022_10_fontana2.webp",
    categoria: "Subsidios",
    cuerpo: [
      { p: "Mi Casa Ya es el programa del Ministerio de Vivienda que ayuda a los hogares a pagar la cuota inicial de una vivienda nueva VIS o VIP. Estos son los requisitos generales y cómo se calcula el monto." },
      { h: "Quién puede postularse" },
      {
        lista: [
          "Hogares con ingresos de hasta 4 salarios mínimos mensuales.",
          "Clasificados en el Sisbén IV entre los grupos A1 y D20.",
          "Que ningún miembro del hogar sea propietario de vivienda en el país.",
          "Que no hayan recibido antes un subsidio de vivienda que se haya hecho efectivo.",
          "Que compren una vivienda nueva de interés social (VIS) o prioritario (VIP).",
        ],
      },
      { h: "Cuánto da" },
      { p: `El monto depende de tu grupo del Sisbén IV: los hogares de los grupos A1 a C8 reciben hasta ${S.sisbenAltoSmmlv} salarios mínimos, y los de C9 a D20 hasta ${S.sisbenMedioSmmlv}. El valor en pesos se calcula con el salario mínimo vigente al momento de la asignación.` },
      { h: "Súmalo al subsidio de tu caja" },
      { p: `Si estás afiliado a una caja de compensación, puedes solicitar también su subsidio. Para hogares con ingresos de hasta 2 salarios mínimos, los dos subsidios juntos pueden llegar hasta ${S.topeCombinadoSmmlv} salarios mínimos.` },
      { h: "Antes de visitarnos" },
      { p: "Consulta tu grupo en la página del Sisbén y revisa tu estado en el portal de Mi Casa Ya. Con esos datos, en la sala de ventas te decimos qué subsidio aplica a tu caso y cómo queda tu cuota." },
      { p: `Fuentes oficiales: Mi Casa Ya (${SITE.miCasaYa}) y Sisbén (${SITE.sisben}). Las condiciones del programa las define el Gobierno y pueden cambiar.` },
    ],
  },
  {
    slug: "paso-a-paso-construyendo-suenos",
    titulo: "Paso a paso: de la separación a la entrega",
    resumen: "Lo que pasa después de que eliges tu apartamento: separación, subsidio, crédito, escrituración y entrega de llaves.",
    fecha: "2026-11-30",
    imagen: "/img/wp/2022_10_paso-apaso.webp",
    categoria: "Proceso",
    cuerpo: [
      { p: "Comprar vivienda sobre planos es un proceso de varios meses. Saber en qué etapa estás y qué sigue te ayuda a prepararte con tiempo." },
      { h: "1. Visita y elección" },
      { p: "En la sala de ventas ves los planos, el apartamento modelo y los precios actualizados. Revisamos contigo tus ingresos, tu ahorro y el subsidio que podría aplicar." },
      { h: "2. Separación" },
      { p: "Separas tu apartamento con el valor acordado y firmas los documentos de vinculación. El detalle de cada documento está en el ABC de la compra." },
      { h: "3. Subsidio y crédito" },
      { p: "Mientras avanza la obra, completas tu cuota inicial y gestionas el subsidio y el crédito hipotecario o leasing con tu banco. Te acompañamos en cada trámite." },
      { h: "4. Escrituración y entrega" },
      { p: "Con el crédito aprobado y el subsidio asignado, se firma la escritura y recibes tu apartamento. Durante todo el proceso puedes revisar tu estado de cuenta en el Portal clientes." },
    ],
  },
  {
    slug: "conoce-nuestra-sala-de-ventas",
    titulo: "Conoce nuestra sala de ventas",
    resumen: "Dónde queda, qué vas a ver y qué llevar para que la visita te sirva de verdad.",
    fecha: "2026-11-30",
    imagen: "/img/wp/2022_10_sala-aprobada.webp",
    categoria: "Sala de ventas",
    cuerpo: [
      { p: `La sala de ventas de AG Constructora queda en ${SITE.direccion}, ${SITE.ciudad}, junto a Reservas del Manantial.` },
      { h: "Qué vas a ver" },
      { lista: ["Planos de cada tipo de apartamento.", "Precios actualizados de AQUA, La Fontana y Cascada Real.", "El subsidio que aplica a tu caso y una simulación de tu cuota."] },
      { h: "Qué llevar" },
      { lista: ["Tu documento de identidad.", "Tu grupo del Sisbén, si lo conoces.", "Un estimado de tus ingresos y tu ahorro o cesantías.", "La carta de aprobación del crédito, si ya la tienes."] },
      { h: "Agenda tu visita" },
      { p: `Escríbenos por WhatsApp al ${SITE.telefonos[0]} y te asignamos un asesor y un horario.` },
    ],
  },
];

export const post = (slug: string) => POSTS.find((p) => p.slug === slug);
