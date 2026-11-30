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
          <p className="display d-l">
            Ven a ver tu
            <br />
            apartamento
          </p>
          <div className={s.ctaAcc}>
            <p className="muted">
              En la sala de ventas ves planos, precios actualizados y el subsidio que aplica a tu caso.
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

        {/* Rótulo de plano */}
        <div className={s.rotulo}>
          <div className={s.celLogo}>
            <Image src="/img/ag-logo-claro.png" alt="AG Constructora" width={96} height={65} />
          </div>
          <div className={s.cel}>
            <span>Sala de ventas</span>
            {SITE.direccion}, {SITE.ciudad}
          </div>
          <div className={s.cel}>
            <span>Teléfonos</span>
            {SITE.telefonos.map((t) => (
              <a key={t} href={`tel:${t.replace(/\s/g, "")}`}>{t}</a>
            ))}
          </div>
          <div className={s.cel}>
            <span>Correo</span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className={s.cel}>
            <span>Legal</span>
            <Link href="/privacidad">Aviso de privacidad</Link>
            <Link href="/tratamiento-de-datos">Tratamiento de datos</Link>
          </div>
          <div className={`${s.cel} ${s.celFin}`}>
            <span>Hoja</span>© {ECONOMIA.anio} {SITE.razonSocial}
          </div>
        </div>
      </div>
    </footer>
  );
}
