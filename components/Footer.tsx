import Link from "next/link";
import Image from "next/image";
import { ECONOMIA, SITE, waLink } from "@/lib/site";
import { PROYECTOS } from "@/lib/proyectos";
import { Flecha, Script } from "./ui";
import s from "./Footer.module.css";

export default function Footer() {
  const venta = PROYECTOS.filter((p) => p.estado !== "entregado");
  const hechos = PROYECTOS.filter((p) => p.estado === "entregado");
  return (
    <footer className={s.pie}>
      <div className={s.cta}>
        <h2>Ven a conocer tu <Script>apartamento</Script></h2>
        <Flecha href={waLink()} claro>Agendar visita por WhatsApp</Flecha>
      </div>

      <div className={s.grid}>
        <div className={s.marca}>
          <Image src="/img/ag-logo-claro.png" alt="AG Constructora" width={74} height={50} />
          <p>
            Sala de ventas<br />
            {SITE.direccion}<br />
            {SITE.ciudad}
          </p>
        </div>

        <div className={s.cols}>
          <div>
            <p className={s.h}>Proyectos</p>
            {venta.map((p) => <Link key={p.slug} href={`/proyectos/${p.slug}`}>{p.corto}</Link>)}
          </div>
          <div>
            <p className={s.h}>Entregados</p>
            {hechos.map((p) => <Link key={p.slug} href={`/proyectos/${p.slug}`}>{p.corto}</Link>)}
          </div>
          <div>
            <p className={s.h}>Comprar</p>
            <Link href="/simulador">Simulador de cuota</Link>
            <Link href="/comparar">Comparar proyectos</Link>
            <Link href="/como-comprar">Cómo comprar</Link>
            <a href={SITE.abcCompra} target="_blank" rel="noopener">ABC de la compra (PDF)</a>
          </div>
          <div>
            <p className={s.h}>Empresa</p>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contacto">Contacto</Link>
            <a href={SITE.portalClientes} target="_blank" rel="noopener">Portal clientes</a>
          </div>
        </div>

        <div className={s.contacto}>
          {SITE.telefonos.map((t) => <a key={t} href={`tel:${t.replace(/\s/g, "")}`}>{t}</a>)}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <span className={s.redes}>
            <a href={SITE.instagram} target="_blank" rel="noopener">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noopener">Facebook</a>
          </span>
        </div>
      </div>

      <div className={s.legal}>
        <span>© {ECONOMIA.anio} {SITE.razonSocial}</span>
        <span><Link href="/privacidad">Aviso de privacidad</Link> · <Link href="/tratamiento-de-datos">Tratamiento de datos</Link></span>
      </div>
    </footer>
  );
}
