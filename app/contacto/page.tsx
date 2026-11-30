import type { Metadata } from "next";
import FormContacto from "@/components/FormContacto";
import { Cajetin, PageHead } from "@/components/ui";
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
        num="K-01"
        titulo="Contacto"
        dato={SITE.ciudad}
        h1={<>Hablemos de<br />tu apartamento</>}
        lead="Déjanos tus datos y un asesor te contacta por WhatsApp para agendar la visita a la sala de ventas."
      />
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className={s.dos}>
            <FormContacto />
            <div className="stack" style={{ ["--gap" as string]: "24px" }}>
              <div className={s.notas} style={{ gridTemplateColumns: "1fr" }}>
                <div>
                  <p className="mono cota-txt">Sala de ventas</p>
                  <p style={{ color: "var(--grafito)" }}>{SITE.direccion}<br />{SITE.ciudad}</p>
                  <a className="link-cota" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener">Cómo llegar ↗</a>
                </div>
                <div>
                  <p className="mono cota-txt">Teléfonos</p>
                  {SITE.telefonos.map((t) => <a key={t} href={`tel:${t.replace(/\s/g, "")}`} style={{ color: "var(--grafito)", textDecoration: "none" }}>{t}</a>)}
                  <a className="btn btn--verde" href={waLink()} target="_blank" rel="noopener" style={{ justifySelf: "start" }}>WhatsApp</a>
                </div>
                <div>
                  <p className="mono cota-txt">Correo</p>
                  <a href={`mailto:${SITE.email}`} style={{ color: "var(--grafito)" }}>{SITE.email}</a>
                </div>
              </div>
              <Cajetin num="K-02" titulo="Ubicación" />
              <iframe
                title="Mapa de la sala de ventas de AG Constructora"
                src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
                loading="lazy"
                style={{ width: "100%", aspectRatio: "4 / 3", border: "1.5px solid var(--grafito)", filter: "grayscale(0.4)" }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
