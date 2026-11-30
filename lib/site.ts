/**
 * Configuración general del sitio. Todo lo que cambia con el tiempo
 * (salario mínimo, reglas de subsidio, tasas) vive aquí para que el
 * equipo comercial lo actualice sin tocar componentes.
 */
export const SITE = {
  nombre: "AG Constructora",
  razonSocial: "A.G. Constructora S.A.S.",
  url: "https://agconstructora.com",
  descripcion:
    "Vivienda VIS y VIP en Soledad, Atlántico. 1.931 viviendas en siete proyectos del Caribe colombiano. Conoce AQUA, La Fontana y Cascada Real en Reservas del Manantial.",
  whatsapp: "573205999999",
  whatsappMensaje: "Hola, quiero agendar una visita a la sala de ventas de AG Constructora.",
  telefonos: ["+57 320 599 9999", "+57 311 736 2052", "+57 310 632 2785"],
  email: "ccomercial@agconstructora.com.co",
  direccion: "Cl. 63 (Prolongación Av. Murillo) No. 14-01",
  ciudad: "Soledad, Atlántico",
  // Sala de ventas en Reservas del Manantial (aprox.). Confirmar pin exacto con comercial.
  geo: { lat: 10.9095, lng: -74.7795 },
  portalClientes:
    "https://manage.smart-home.com.co/CustomerExperience.html?companyCode=1059512&companyColor=7da215",
  instagram: "https://www.instagram.com/ag_constructora/",
  facebook: "https://www.facebook.com/Agconstructora1",
  abcCompra: "/docs/abc-de-la-compra.pdf",
  miCasaYa: "https://subsidiosfonvivienda.minvivienda.gov.co/micasaya/",
  sisben: "https://www.sisben.gov.co/Paginas/consulta-tu-grupo.html",
} as const;

/**
 * Parámetros económicos 2026.
 * SMMLV: Decreto 159 de 2026 ($1.750.905).
 * Mi Casa Ya (Minvivienda): 30 SMMLV Sisbén A1–C8, 20 SMMLV C9–D20.
 * Caja de compensación: concurrente para hogares con ingresos ≤ 2 SMMLV,
 * con tope combinado de 50 SMMLV (valor real depende de cada caja).
 */
export const ECONOMIA = {
  anio: 2026,
  smmlv: 1_750_905,
  subsidio: {
    sisbenAltoSmmlv: 30, // A1–C8
    sisbenMedioSmmlv: 20, // C9–D20
    topeCombinadoSmmlv: 50,
    cajaHasta2Smmlv: 20, // estimado conservador; cada caja define su monto
    cajaHasta4Smmlv: 10, // estimado conservador
  },
  credito: {
    tasaEA: 0.125, // tasa efectiva anual de referencia VIS
    plazosAnios: [15, 20, 25, 30],
    financiacionMax: 0.8, // % del valor que presta el banco en VIS
    cuotaMaxIngreso: 0.3, // la cuota no puede superar el 30 % del ingreso
  },
  separacionMinima: 0.05, // % de cuota inicial sugerido para separar (confirmar con comercial)
} as const;

export function waLink(mensaje: string = SITE.whatsappMensaje) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const pesos = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(
    Math.round(n),
  );

export const numero = (n: number, dec = 0) =>
  new Intl.NumberFormat("es-CO", { maximumFractionDigits: dec, minimumFractionDigits: dec }).format(n);
