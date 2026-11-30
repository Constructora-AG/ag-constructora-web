import type { Metadata } from "next";
import FormContacto from "@/components/FormContacto";
import { Cab, Flecha, PageHead } from "@/components/ui";
import { SITE, waLink } from "@/lib/site";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Contacto y sala de ventas",
  description: `Sala de ventas de AG Constructora: ${SITE.direccion}, ${SITE.ciudad}. Escríbenos por WhatsApp al ${SITE.telefonos[0]}.`,
  alternates: { canonical: "/contacto" },
};

export default function Contacto() {
  const q = encodeURIComponent(`${SITE.direccion}, ${SITE.ciudad}`);
  return (
    <>
      <PageHead
        eyebrow="Sala de ventas · Soledad"
        h1="Hablemos de tu apartamento"
        lead="Déjanos tus datos y un asesor te contacta por WhatsApp para agendar la visita a la sala de ventas."
      >
        <Flecha href={waLink()} claro>Escribir por WhatsApp</Flecha>
      </PageHead>
      <section className="section">
        <div className="wrap">
          <div className={s.contacto}>
            <div data-reveal>
              <p className="eyebrow">Tus datos</p>
              <FormContacto />
            </div>
            <div className={s.datosContacto} data-reveal>
              <div>
                <p className="eyebrow">Sala de ventas</p>
                <p>{SITE.direccion}<br />{SITE.ciudad}</p>
                <Flecha href={`https://www.google.com/maps/search/?api=1&query=${q}`}>Cómo llegar</Flecha>
              </div>
              <div>
                <p className="eyebrow">Teléfonos</p>
                {SITE.telefonos.map((t) => <a key={t} href={`tel:${t.replace(/\s/g, "")}`}>{t}</a>)}
              </div>
              <div>
                <p className="eyebrow">Correo</p>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Ubicación" titulo="Calle 63, prolongación de la Avenida Murillo" />
          <iframe
            className={s.mapaFrame}
            title="Mapa de la sala de ventas de AG Constructora"
            src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
