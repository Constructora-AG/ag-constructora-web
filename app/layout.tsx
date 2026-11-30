import type { Metadata, Viewport } from "next";
import { Jost, Kaushan_Script } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";

const jost = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-jost", display: "swap" });
const kaushan = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "AG Constructora · Vivienda VIS y VIP en Soledad, Atlántico", template: "%s · AG Constructora" },
  description: SITE.descripcion,
  openGraph: { type: "website", locale: "es_CO", siteName: SITE.nombre, images: ["/img/hv/manantial-aereo.webp"] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#14181a" };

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
    <html lang="es-CO" className={`${jost.variable} ${kaushan.variable}`}>
      <body>
        <a className="skip" href="#contenido">Saltar al contenido</a>
        {/* Los ejes del edificio: dos líneas verticales que recorren todo el sitio */}
        <div className="ejes" aria-hidden><div><i /><i /></div></div>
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
