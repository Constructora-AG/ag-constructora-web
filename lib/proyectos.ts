export type Estado = "en-venta" | "en-obra" | "entregado" | "comercial";
export type Tipo = "VIP" | "VIS" | "Comercial";

export interface Tipologia {
  nombre: string;
  area: number; // m²
  alcobas: string;
  banos: number;
  espacios: string[];
  plano?: string;
}

export interface Proyecto {
  slug: string;
  nombre: string;
  corto: string;
  tipo: Tipo;
  estado: Estado;
  municipio: string;
  sector?: string;
  macro?: boolean; // pertenece a Reservas del Manantial
  logo?: string;
  portada: string;
  resumen: string;
  descripcion: string[];
  cifras: { valor: string; etiqueta: string }[];
  unidades?: number;
  areas?: number[];
  areaConstruida?: number;
  torres?: string;
  precioSmmlv?: number; // precio de referencia en SMMLV (confirmar vigencia con comercial)
  alcobas?: string;
  banos?: string;
  amenidades: string[];
  tipologias: Tipologia[];
  galeria: { src: string; alt: string }[];
  brochure?: string;
  video?: string;
  rol?: string;
  mapa?: string;
}

export const ESTADO_LABEL: Record<Estado, string> = {
  "en-venta": "En venta",
  "en-obra": "En obra",
  entregado: "Entregado",
  comercial: "Etapa comercial",
};

export const PROYECTOS: Proyecto[] = [
  {
    slug: "aqua",
    nombre: "AQUA Club Residencial",
    corto: "AQUA",
    tipo: "VIP",
    estado: "en-venta",
    municipio: "Soledad",
    sector: "Reservas del Manantial",
    macro: true,
    logo: "/img/logo-aqua.png",
    portada: "/img/hv/aqua-fachada-1.webp",
    resumen: "Nuestro primer proyecto VIP: apartamentos de 46 m² con balcón y 15 zonas comunes.",
    descripcion: [
      "AQUA es el primer conjunto de vivienda de interés prioritario de Reservas del Manantial: 20 bloques de cinco pisos con balcón en cada apartamento y patio en los primeros pisos.",
      "Tiene más de quince zonas comunes, desde coworking y lavandería hasta parque para mascotas, en el sector de mayor crecimiento de Soledad.",
    ],
    cifras: [
      { valor: "400", etiqueta: "apartamentos" },
      { valor: "46 m²", etiqueta: "por apartamento" },
      { valor: "20", etiqueta: "bloques de 5 pisos" },
      { valor: "18.654 m²", etiqueta: "construidos" },
    ],
    unidades: 400,
    areas: [46],
    areaConstruida: 18654,
    torres: "20 bloques de 5 pisos",
    precioSmmlv: 90,
    alcobas: "2",
    banos: "1 y/o 2",
    amenidades: [
      "Coworking",
      "Lavandería",
      "Salón social abierto",
      "Salón de juegos",
      "Zona de juegos de mesa",
      "Cancha de ping pong",
      "Gimnasio biosaludable",
      "Zona BBQ",
      "Zona zen",
      "Zona de pícnic",
      "Parque de mascotas",
      "Parque infantil",
      "Oratorio",
      "Portabicicletas",
      "Zona de motos",
      "Dos locales comerciales internos",
      "Portería",
      "121 parqueaderos entre visitantes y comunes",
    ],
    tipologias: [
      {
        nombre: "Apartamento 46 m²",
        area: 46,
        alcobas: "2",
        banos: 1,
        espacios: ["Sala-comedor", "Cocina", "2 alcobas", "1 baño", "Zona de labores", "Balcón"],
        plano: "/img/aqua-plano-amoblado.webp",
      },
    ],
    mapa: "/img/wp/2022_07_mapaalta.webp",
    galeria: [
      { src: "/img/hv/aqua-aereo-render.webp", alt: "Render aéreo de AQUA Club Residencial" },
      { src: "/img/hv/aqua-porteria.webp", alt: "Portería de AQUA" },
      { src: "/img/hv/aqua-parque-render.webp", alt: "Parque de AQUA" },
      { src: "/img/wp/aqua-living_08.webp", alt: "Sala con salida al balcón" },
      { src: "/img/wp/aqua-living_05.webp", alt: "Comedor y cocina" },
      { src: "/img/wp/aqua-kitchen_02.webp", alt: "Cocina" },
      { src: "/img/wp/aqua-bedroom_03_01.webp", alt: "Alcoba principal" },
      { src: "/img/wp/aqua-bedroom_02_01.webp", alt: "Alcoba 2" },
    ],
    brochure: "/docs/brochure-aqua.pdf",
    video: "/video/aqua-sala.mp4",
  },
  {
    slug: "la-fontana",
    nombre: "La Fontana Home Club",
    corto: "La Fontana",
    tipo: "VIS",
    estado: "en-venta",
    municipio: "Soledad",
    sector: "Reservas del Manantial",
    macro: true,
    logo: "/img/logo-fontana.png",
    portada: "/img/hv/fontana-porteria-render.webp",
    resumen: "El primer home club de Soledad: apartamentos de 51,20 y 56,26 m² con piscina y vóley playa.",
    descripcion: [
      "La Fontana es el segundo conjunto de Reservas del Manantial: torres gemelas de cinco pisos con apartamentos de 51,20 y 56,26 m², de dos o tres alcobas.",
      "El sector El Manantial, al norte de Soledad, está cerca de la Alcaldía, colegios, el Estadio Metropolitano, la Terminal de Transportes, el aeropuerto, hospitales y centros comerciales.",
    ],
    cifras: [
      { valor: "480", etiqueta: "apartamentos" },
      { valor: "51,2 y 56,26 m²", etiqueta: "dos áreas" },
      { valor: "12", etiqueta: "torres de 5 pisos" },
      { valor: "25.385 m²", etiqueta: "construidos" },
    ],
    unidades: 480,
    areas: [51.2, 56.26],
    areaConstruida: 25385,
    torres: "12 torres de 5 pisos",
    precioSmmlv: 99,
    alcobas: "2 y/o 3",
    banos: "1 y/o 2",
    amenidades: [
      "Piscina para adultos",
      "Piscina para niños",
      "Cancha de vóley playa",
      "Gimnasio biosaludable",
      "Zona BBQ",
      "Zona zen",
      "Salón social",
      "Salón infantil",
      "Parque infantil",
      "Parque de mascotas",
      "Senderos peatonales",
      "Oratorio",
      "Zona de lavandería",
      "Zona de reciclaje",
    ],
    tipologias: [
      { nombre: "Tipo 1 · 51,20 m²", area: 51.2, alcobas: "2", banos: 1, espacios: ["Sala-comedor", "Cocina", "2 alcobas", "1 baño", "Zona de labores"], plano: "/img/wp/2022_07_1-bano-512-plano-tipo.webp" },
      { nombre: "Tipo 2 · 51,20 m²", area: 51.2, alcobas: "2", banos: 2, espacios: ["Sala-comedor", "Cocina", "2 alcobas", "2 baños", "Zona de labores"], plano: "/img/wp/2022_07_51.2-plano-tipo.webp" },
      { nombre: "Tipo 3 · 51,20 m²", area: 51.2, alcobas: "3", banos: 2, espacios: ["Sala-comedor", "Cocina", "Alcoba principal + 2 auxiliares", "2 baños", "Zona de labores"] },
      { nombre: "Tipo 1 · 56,26 m²", area: 56.26, alcobas: "2", banos: 1, espacios: ["Sala-comedor", "Cocina", "Alcoba principal + 1 auxiliar", "1 baño", "Estar de TV", "Zona de estudio", "Zona de labores"], plano: "/img/wp/2022_07_1-bano-55-plano-tipo-1.webp" },
      { nombre: "Tipo 2 · 56,26 m²", area: 56.26, alcobas: "2", banos: 2, espacios: ["Sala-comedor", "Cocina", "Alcoba principal + 1 auxiliar", "2 baños", "Estar de TV", "Zona de estudio", "Zona de labores"], plano: "/img/wp/2022_07_55-plano-tipo-2.webp" },
      { nombre: "Tipo 3 · 56,26 m²", area: 56.26, alcobas: "3", banos: 2, espacios: ["Sala-comedor", "Cocina", "Alcoba principal + 2 auxiliares", "2 baños", "Zona de estudio", "Zona de labores"], plano: "/img/wp/2022_07_tipo3.webp" },
    ],
    mapa: "/img/wp/2022_07_mapaalta.webp",
    galeria: [
      { src: "/img/hv/fontana-piscina-render.webp", alt: "Piscina de La Fontana" },
      { src: "/img/hv/fontana-parque-render.webp", alt: "Parque de La Fontana" },
      { src: "/img/wp/fontana-torre-11.webp", alt: "Sala-comedor del apartamento modelo" },
      { src: "/img/wp/fontana-torre-13.webp", alt: "Cocina abierta" },
      { src: "/img/wp/fontana-torre-17.webp", alt: "Alcoba principal" },
      { src: "/img/wp/fontana-torre-16.webp", alt: "Alcoba auxiliar" },
      { src: "/img/wp/fontana-avance-1.webp", alt: "Sala del apartamento tipo" },
      { src: "/img/wp/fontana-torre-18.webp", alt: "Baño" },
    ],
    brochure: "/docs/brochure-fontana.pdf",
  },
  {
    slug: "cascada-real",
    nombre: "Cascada Real",
    corto: "Cascada Real",
    tipo: "VIS",
    estado: "en-obra",
    municipio: "Soledad",
    sector: "Reservas del Manantial",
    macro: true,
    logo: "/img/logo-cascada.png",
    portada: "/img/hv/cascada-aereo.webp",
    resumen: "320 apartamentos de 51,2 m² en conjunto cerrado. Primera y segunda etapa construidas.",
    descripcion: [
      "Cascada Real es el conjunto cerrado que abrió Reservas del Manantial: 320 apartamentos de 51,2 m² en torres gemelas con ocho apartamentos por piso.",
      "La primera y la segunda etapa ya están construidas; la tercera está en obra.",
    ],
    cifras: [
      { valor: "320", etiqueta: "apartamentos" },
      { valor: "51,2 m²", etiqueta: "por apartamento" },
      { valor: "8", etiqueta: "bloques de 5 pisos" },
      { valor: "16.384 m²", etiqueta: "construidos" },
    ],
    unidades: 320,
    areas: [51.2],
    areaConstruida: 16384,
    torres: "8 bloques de 5 pisos",
    alcobas: "2",
    banos: "1 y/o 2",
    amenidades: [
      "Piscina para adultos y niños",
      "Cancha múltiple",
      "Kiosco comunal abierto",
      "Parque infantil",
      "Senderos peatonales",
      "Zonas verdes",
      "Parqueadero comunal",
      "Portería",
      "Conjunto cerrado",
    ],
    tipologias: [
      { nombre: "Tipo 1 · 51,2 m²", area: 51.2, alcobas: "2", banos: 1, espacios: ["Sala-comedor", "Cocina", "2 alcobas", "1 baño", "Zona de labores"], plano: "/img/wp/2022_07_plan-basico-a.webp" },
      { nombre: "Tipo 2 · 51,2 m²", area: 51.2, alcobas: "2", banos: 2, espacios: ["Sala-comedor", "Cocina", "2 alcobas", "2 baños", "Zona de labores"], plano: "/img/wp/2022_07_dos-alcobas.webp" },
      { nombre: "Tipo 3 · 51,2 m²", area: 51.2, alcobas: "2 + área útil", banos: 2, espacios: ["Sala-comedor", "Cocina", "2 alcobas + área útil", "2 baños", "Zona de labores"], plano: "/img/wp/2022_07_aptomanatiales-tipo2-a.webp" },
    ],
    mapa: "/img/wp/2022_07_mapaalta.webp",
    galeria: [
      { src: "/img/hv/cascada-entrada-render.webp", alt: "Entrada de Cascada Real" },
      { src: "/img/wp/cascada-g-2.webp", alt: "Sala" },
      { src: "/img/wp/cascada-g-14.webp", alt: "Comedor" },
      { src: "/img/wp/cascada-g-10.webp", alt: "Cocina" },
      { src: "/img/wp/cascada-g-24.webp", alt: "Alcoba" },
      { src: "/img/wp/cascada-g-17.webp", alt: "Baño" },
    ],
    brochure: "/docs/plegable-cascada-real.pdf",
  },
  {
    slug: "plaza-63",
    nombre: "Plaza 63",
    corto: "Plaza 63",
    tipo: "Comercial",
    estado: "comercial",
    municipio: "Soledad",
    sector: "Calle 63 · Prolongación Av. Murillo",
    portada: "/img/hv/plaza63-fachada.webp",
    resumen: "Centro de conveniencia con 20 locales, ancla D1 y estación de servicio Primax.",
    descripcion: [
      "Plaza 63 le da a pequeñas y medianas empresas un lugar en un sector de Soledad en pleno crecimiento, sobre la Calle 63, prolongación de la Avenida Murillo.",
      "Queda cerca de la Terminal Metropolitana de Transportes, la estación de Transmetro Portal de Soledad y el C.C. Nuestro Atlántico.",
    ],
    cifras: [
      { valor: "20", etiqueta: "locales" },
      { valor: "3", etiqueta: "islas" },
      { valor: "1", etiqueta: "cajero" },
      { valor: "1", etiqueta: "estación Primax" },
    ],
    amenidades: [
      "Ancla D1",
      "Dos niveles",
      "Vigilancia CCTV",
      "Área infantil",
      "Baterías de baños",
      "Sistema de prevención de incendios",
    ],
    tipologias: [],
    galeria: [
      { src: "/img/hv/plaza63-fachada.webp", alt: "Fachada de Plaza 63" },
      { src: "/img/hv/plaza63-aereo.webp", alt: "Vista aérea de Plaza 63" },
    ],
  },
  {
    slug: "portal-de-soledad",
    nombre: "Portal de Soledad",
    corto: "Portal de Soledad",
    tipo: "VIS",
    estado: "entregado",
    municipio: "Soledad",
    portada: "/img/hv/portal-torres.webp",
    resumen: "Cinco torres de diez pisos con 200 apartamentos de 65 m².",
    descripcion: [
      "Cinco torres de diez pisos con 200 apartamentos de 65 m², de 2 o 3 alcobas, estudio y 2 baños.",
      "Cámaras de vigilancia, cerramiento eléctrico, planta eléctrica, piscinas para niños y adultos, cancha múltiple y salón social. AG hizo la gerencia, la construcción y las ventas.",
    ],
    cifras: [
      { valor: "200", etiqueta: "apartamentos" },
      { valor: "15.535 m²", etiqueta: "construidos" },
      { valor: "156", etiqueta: "parqueaderos" },
      { valor: "10", etiqueta: "pisos por torre" },
    ],
    unidades: 200,
    areas: [65, 57.03],
    areaConstruida: 15535,
    torres: "5 torres de 10 pisos",
    alcobas: "2 o 3",
    banos: "2",
    amenidades: ["Piscina para adultos y niños", "Cancha múltiple", "Salón social", "Zona BBQ", "Zona de mascotas", "Parqueadero de visitantes", "Planta eléctrica", "Cerramiento eléctrico"],
    tipologias: [
      { nombre: "65 m² · 2 alcobas + estudio", area: 65, alcobas: "2", banos: 2, espacios: ["Sala-comedor", "Cocina", "2 alcobas", "Estudio", "2 baños", "Balcón", "Zona de labores"], plano: "/img/wp/2022_09_tipo1.webp" },
      { nombre: "65 m² · 3 alcobas", area: 65, alcobas: "3", banos: 2, espacios: ["Sala-comedor", "Cocina", "3 alcobas", "2 baños", "Balcón", "Zona de labores"], plano: "/img/wp/2022_09_tipo2.webp" },
    ],
    mapa: "/img/wp/2022_09_mapa.webp",
    galeria: [
      { src: "/img/wp/2022_09_20190920_100732-min-1-scaled.webp", alt: "Torres de Portal de Soledad" },
      { src: "/img/wp/portal-g-9.webp", alt: "Sala" },
      { src: "/img/wp/portal-g-5.webp", alt: "Cocina" },
      { src: "/img/wp/portal-g-1.webp", alt: "Alcoba principal" },
      { src: "/img/wp/portal-g-7.webp", alt: "Alcoba auxiliar" },
      { src: "/img/wp/portal-g-3.webp", alt: "Baño" },
    ],
    brochure: "/docs/portal-de-soledad.pdf",
    rol: "Gerencia, construcción y ventas",
  },
  {
    slug: "san-antonio",
    nombre: "Urbanización San Antonio",
    corto: "San Antonio",
    tipo: "VIP",
    estado: "entregado",
    municipio: "Sabanagrande",
    portada: "/img/hv/sanantonio-aereo-2.webp",
    resumen: "204 casas VIP de un piso en lotes de 78 m², ampliables.",
    descripcion: [
      "Proyecto urbanístico VIP en 3 hectáreas sobre la variante Sabanagrande–Ponedera, a 90 metros del parque Estadio Sabanagrande.",
      "Cada casa se entregó con 46,32 m² construidos sobre un lote de 78 m²: antejardín, parqueadero, sala-comedor, cocina, dos alcobas, dos baños, zona de labores y patio, con espacio para ampliar una tercera alcoba.",
    ],
    cifras: [
      { valor: "204", etiqueta: "casas VIP" },
      { valor: "78 m²", etiqueta: "de lote" },
      { valor: "46,32 m²", etiqueta: "construidos por casa" },
      { valor: "3 ha", etiqueta: "de urbanismo" },
    ],
    unidades: 204,
    areas: [46.32],
    amenidades: ["Parques infantiles", "Cancha múltiple", "Antejardín y parqueadero por casa"],
    tipologias: [
      { nombre: "Casa 46,32 m² en lote de 78 m²", area: 46.32, alcobas: "2 (ampliable a 3)", banos: 2, espacios: ["Antejardín", "Parqueadero", "Sala-comedor", "Cocina", "2 alcobas", "2 baños", "Zona de labores", "Patio"], plano: "/img/wp/2022_11_vis-sabanagrande-para-psd-v3.webp" },
    ],
    mapa: "/img/wp/2022_11_mapa.webp",
    galeria: [
      { src: "/img/wp/sanantonio-g-1.webp", alt: "Fachada de casa en San Antonio" },
      { src: "/img/wp/sanantonio-g-7.webp", alt: "Vista aérea del urbanismo" },
      { src: "/img/wp/sanantonio-g-3.webp", alt: "Calle interna" },
      { src: "/img/wp/sanantonio-g-5.webp", alt: "Casas con antejardín" },
      { src: "/img/wp/sanantonio-g-6.webp", alt: "Vías y zonas verdes" },
    ],
    brochure: "/docs/brochure-san-antonio.pdf",
    rol: "Construcción tradicional en mampostería",
  },
  {
    slug: "casa-grande",
    nombre: "Casa Grande",
    corto: "Casa Grande",
    tipo: "VIP",
    estado: "entregado",
    municipio: "Galapa",
    portada: "/img/hv/galapa-casas.webp",
    resumen: "Urbanización en el casco urbano de Galapa, a cuatro cuadras de la plaza.",
    descripcion: ["Urbanización en el casco urbano de Galapa, a cuatro cuadras de la plaza. AG Constructora construyó 27 de sus casas."],
    cifras: [
      { valor: "27", etiqueta: "casas construidas" },
      { valor: "2.305 m²", etiqueta: "construidos" },
    ],
    unidades: 27,
    amenidades: [],
    tipologias: [],
    galeria: [
      { src: "/img/hv/galapa-casas.webp", alt: "Casas de Casa Grande en Galapa" },
    ],
    rol: "Participación como constructor",
  },
  {
    slug: "las-acacias",
    nombre: "Las Acacias",
    corto: "Las Acacias",
    tipo: "VIP",
    estado: "entregado",
    municipio: "Santa Marta",
    portada: "/img/hv/acacias-casas.webp",
    resumen: "300 casas de interés prioritario para la Organización Popular de Vivienda.",
    descripcion: [
      "300 casas de interés prioritario para la Organización Popular de Vivienda, cada una con dos alcobas, baño, sala-comedor y patio de ropas.",
    ],
    cifras: [
      { valor: "300", etiqueta: "casas VIP" },
      { valor: "9.205 m²", etiqueta: "construidos" },
    ],
    unidades: 300,
    amenidades: ["Parques infantiles", "Cancha múltiple"],
    tipologias: [],
    galeria: [
      { src: "/img/hv/acacias-casas.webp", alt: "Casas de Las Acacias en Santa Marta" },
    ],
    rol: "Participación como constructor",
  },
];

export const proyecto = (slug: string) => PROYECTOS.find((p) => p.slug === slug);
export const enVenta = () => PROYECTOS.filter((p) => p.estado === "en-venta" || p.estado === "en-obra").filter((p) => p.tipo !== "Comercial");
export const construidos = () => PROYECTOS.filter((p) => p.estado === "entregado");

export const TOTALES = {
  viviendas: 1931,
  m2: 90469,
  municipios: 4,
  proyectos: 8,
};

/** m² construidos declarados por proyecto (0 si no está publicado). */
export const m2Construidos = (p: Proyecto) =>
  p.areaConstruida ?? Number((p.cifras.find((c) => c.etiqueta === "construidos")?.valor ?? "0").replace(/[^\d]/g, ""));
