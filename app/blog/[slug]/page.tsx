import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cajetin } from "@/components/ui";
import { POSTS, post } from "@/lib/blog";
import { waLink } from "@/lib/site";
import s from "../blog.module.css";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = post(slug);
  if (!p) return {};
  return { title: p.titulo, description: p.resumen, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { images: [p.imagen], type: "article" } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = post(slug);
  if (!p) notFound();
  const fecha = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(new Date(p.fecha));
  return (
    <article className="section section--tight">
      <div className="wrap">
        <Cajetin num="B-01" titulo={p.categoria} dato={fecha} />
        <div className={s.post}>
          <header>
            <h1 className="display d-l">{p.titulo}</h1>
            <p className="lead muted">{p.resumen}</p>
          </header>
          <div className={`${s.postImg} marco`}><Image src={p.imagen} alt="" fill priority sizes="(max-width: 900px) 100vw, 70vw" /></div>
          <div className={s.cuerpo}>
            {p.cuerpo.map((b, i) =>
              b.h ? <h2 key={i}>{b.h}</h2> : b.lista ? <ul key={i}>{b.lista.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{b.p}</p>,
            )}
          </div>
          <div className={s.cta}>
            <Link href="/simulador" className="btn">Simular mi subsidio y cuota</Link>
            <a href={waLink()} className="btn btn--verde" target="_blank" rel="noopener">Agendar visita</a>
          </div>
        </div>
      </div>
    </article>
  );
}
