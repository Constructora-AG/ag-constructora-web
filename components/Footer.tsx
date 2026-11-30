import Link from "next/link";
import Image from "next/image";
import { ECONOMIA, SITE, waLink } from "@/lib/site";
import { PROYECTOS } from "@/lib/proyectos";
import s from "./Footer.module.css";

export default function Footer() {
  const venta = PROYECTOS.filter((p) => p.estado !== "entregado");
  const hechos = PROYECTOS.filter((p) => p.estado === "entregado");
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <div className={s.cta}>
          <p className="display d-l">Agenda tu visita a la sala de ventas</p>
          <div className={s.ctaAcc}>
            <p className="muted">
              Ves los planos, el apartamento modelo, los precios actualizados y el subsidio que aplica a tu caso.
            </p>
            <a href={waLink()} className="btn btn--verde" target="_blank" rel="noopener">
              Agendar visita por WhatsApp
            </a>
          </div>
        </div>

        <div className={s.cols}>
          <div>
            <p className={s.h}>Proyectos</p>
            {venta.map((p) => (
              <Link key={p.slug} href={`/proyectos/${p.slug}`}>{p.corto}</Link>
            ))}
          </div>
          <div>
            <p className={s.h}>Construidos</p>
            {hechos.map((p) => (
              <Link key={p.slug} href={`/proyectos/${p.slug}`}>{p.corto}</Link>
            ))}
          </div>
          <div>
            <p className={s.h}>Comprar</p>
            <Link href="/simulador">Simulador de subsidio y cuota</Link>
            <Link href="/comparar">Comparar proyectos</Link>
            <Link href="/como-comprar">Cómo comprar</Link>
            <a href={SITE.abcCompra} target="_blank" rel="noopener">ABC de la compra (PDF)</a>
            <a href={SITE.portalClientes} target="_blank" rel="noopener">Portal clientes</a>
          </div>
          <div>
            <p className={s.h}>Empresa</p>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contacto">Contacto</Link>
            <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a>
          </div>
        </div>

        <div className={s.base}>
          <Image src="/img/ag-logo-claro.png" alt="AG Constructora" width={72} height={49} />
          <p>
            Sala de ventas: {SITE.direccion}, {SITE.ciudad}
            <br />
            {SITE.telefonos.map((t, i) => (
              <span key={t}>{i > 0 && " · "}<a href={`tel:${t.replace(/\s/g, "")}`}>{t}</a></span>
            ))}
            {" · "}<a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <p className={s.legal}>
            © {ECONOMIA.anio} {SITE.razonSocial} · <Link href="/privacidad">Aviso de privacidad</Link> ·{" "}
            <Link href="/tratamiento-de-datos">Tratamiento de datos</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
