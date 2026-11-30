/**
 * Plano real del apartamento AQUA 46 m² (fuente: plano amoblado de la constructora).
 * Coordenadas en el sistema de la imagen original (1200 × 1084 px).
 */
export const PLANO_VB = { w: 1200, h: 1084 };

export interface Espacio {
  id: string;
  nombre: string;
  ancho: number; // m
  largo: number; // m
  poly: string;
  label: [number, number];
  render?: string;
  nota: string;
}

export const AQUA_ESPACIOS: Espacio[] = [
  {
    id: "sala", nombre: "Sala", ancho: 2.35, largo: 2.4,
    poly: "730,470 1165,470 1165,878 822,878 822,592 730,592",
    label: [990, 680], render: "/img/wp/aqua-living_08.webp",
    nota: "Abierta al comedor, con luz directa desde el balcón.",
  },
  {
    id: "comedor", nombre: "Comedor", ancho: 3.0, largo: 1.6,
    poly: "730,282 1165,282 1165,470 730,470",
    label: [945, 400], render: "/img/wp/aqua-living_05.webp",
    nota: "Une la cocina con la sala; cabe una mesa para cuatro.",
  },
  {
    id: "cocina", nombre: "Cocina", ancho: 2.35, largo: 1.5,
    poly: "797,92 1048,92 1048,190 1165,190 1165,275 797,275",
    label: [960, 215], render: "/img/wp/aqua-kitchen_02.webp",
    nota: "Mesón con estufa de cuatro puestos y lavaplatos.",
  },
  {
    id: "labores", nombre: "Labores", ancho: 1.4, largo: 1.25,
    poly: "625,92 797,92 797,272 625,272",
    label: [711, 205], render: "/img/wp/aqua-kitchen_03.webp",
    nota: "Zona de ropas con lavadero, junto a la cocina.",
  },
  {
    id: "bano", nombre: "Baño", ancho: 2.0, largo: 1.15,
    poly: "426,288 718,288 718,455 426,455",
    label: [560, 400],
    nota: "Lavamanos, sanitario y ducha separada.",
  },
  {
    id: "principal", nombre: "Alcoba principal", ancho: 2.6, largo: 3.4,
    poly: "30,92 410,92 410,582 190,582 190,650 30,650",
    label: [210, 340], render: "/img/wp/aqua-bedroom_03_01.webp",
    nota: "La alcoba más grande, con espacio para cama doble y clóset.",
  },
  {
    id: "alcoba2", nombre: "Alcoba 2", ancho: 2.3, largo: 2.7,
    poly: "200,598 540,598 540,995 200,995",
    label: [370, 800], render: "/img/wp/aqua-bedroom_02_01.webp",
    nota: "Para dos camas sencillas o un cuarto de niños.",
  },
  {
    id: "multiple", nombre: "Múltiple", ancho: 1.8, largo: 2.7,
    poly: "556,598 815,598 815,995 556,995",
    label: [686, 800], render: "/img/wp/aqua-bedroom_02_03.webp",
    nota: "Espacio flexible: estudio, comedor auxiliar o zona de juegos.",
  },
  {
    id: "balcon", nombre: "Balcón", ancho: 2.35, largo: 0.6,
    poly: "832,888 1165,888 1165,995 832,995",
    label: [998, 945], render: "/img/wp/aqua-living_08.webp",
    nota: "Asomado a la sala, a lo largo de toda su fachada.",
  },
];

/** Muros (polilíneas) en el orden en que se “dibujan”. */
export const AQUA_MUROS: string[] = [
  "20,80 420,80 420,272",
  "20,80 20,656 190,656 190,1004 826,1004 826,880 1172,880",
  "1172,880 1172,470",
  "1172,335 1172,186 1052,186 1052,80 614,80 614,272",
  "420,280 830,280",
  "726,280 726,462 516,462",
  "420,340 420,470",
  "190,590 428,590",
  "548,590 548,1004",
  "1046,326 1172,326",
];

/** Vanos (ventanas/puertas) en línea fina. */
export const AQUA_VANOS: string[] = [
  "32,590 182,590",
  "380,1000 540,1000",
  "884,880 1164,880",
  "1172,340 1172,466",
  "504,276 600,276",
  "614,180 614,272",
];
