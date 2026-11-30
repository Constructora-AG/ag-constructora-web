import type { NextConfig } from "next";

/** Redirecciones permanentes desde las URL del WordPress anterior. */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/proyecto/aqua", destination: "/proyectos/aqua", permanent: true },
      { source: "/proyecto/la-fontana-home-club", destination: "/proyectos/la-fontana", permanent: true },
      { source: "/proyecto/cascada-real", destination: "/proyectos/cascada-real", permanent: true },
      { source: "/proyecto/portal-de-la-soledad", destination: "/proyectos/portal-de-soledad", permanent: true },
      { source: "/proyecto/urbanizacion-san-antonio", destination: "/proyectos/san-antonio", permanent: true },
      { source: "/proyecto/:slug*", destination: "/proyectos", permanent: true },
      { source: "/contact", destination: "/contacto", permanent: true },
      { source: "/politica-de-datos", destination: "/tratamiento-de-datos", permanent: true },
      { source: "/aviso-de-privacidad", destination: "/privacidad", permanent: true },
      { source: "/pqrs", destination: "/contacto", permanent: true },
      { source: "/wp-content/uploads/2022/10/ABC-DE-LA-COMPRA-AG-CONSTRUCTORA.pdf", destination: "/docs/abc-de-la-compra.pdf", permanent: true },
      { source: "/wp-content/uploads/2023/09/brochure-Aqua.pdf", destination: "/docs/brochure-aqua.pdf", permanent: true },
      { source: "/wp-content/uploads/2023/01/17122022-Brohure-Fontana.pdf", destination: "/docs/brochure-fontana.pdf", permanent: true },
      { source: "/wp-content/uploads/2022/09/PLEGABLE-Cascada-real.pdf", destination: "/docs/plegable-cascada-real.pdf", permanent: true },
      { source: "/wp-content/uploads/2022/09/portal-de-soledad.pdf", destination: "/docs/portal-de-soledad.pdf", permanent: true },
      { source: "/wp-content/uploads/2022/11/Brouchure-San-Antonio-24-oct-2022.pdf", destination: "/docs/brochure-san-antonio.pdf", permanent: true },
      { source: "/blog/:slug((?!requisitos-subsidio-mi-casa-ya|paso-a-paso-construyendo-suenos|conoce-nuestra-sala-de-ventas).*)", destination: "/blog", permanent: true },
      { source: "/feed", destination: "/blog", permanent: true },
    ];
  },
};

export default nextConfig;
