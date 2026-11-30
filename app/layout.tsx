import type { Metadata, Viewport } from "next";
import { Archivo, Atkinson_Hyperlegible, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const atkinson = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-atkinson", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "AG Constructora · Vivienda VIS y VIP en Soledad, Atlántico", template: "%s · AG Constructora" },
  description: SITE.descripcion,
  openGraph: { type: "website", locale: "es_CO", siteName: SITE.nombre, images: ["/img/hv/manantial-aereo.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1d2427" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.razonSocial,
  url: SITE.url,
  telephone: SITE.telefonos[0],
  email: SITE.email,
  address: { "@type": "PostalAddress", streetAddress: SITE.direccion, addressLocality: "Soledad", addressRegion: "Atlántico", addressCountry: "CO" },
  sameAs: [SITE.instagram, SITE.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${archivo.variable} ${atkinson.variable} ${plex.variable}`}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFlotante />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
