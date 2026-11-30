import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Flecha, PageHead } from "@/components/ui";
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
    <>
      <PageHead eyebrow={`${p.categoria} · ${fecha}`} h1={p.titulo} lead={p.resumen} />
      <article className="section">
        <div className="wrap">
          <div className={s.post}>
            <div className={s.postImg} data-reveal><Image src={p.imagen} alt="" fill sizes="(max-width: 1100px) 100vw, 60vw" /></div>
            <div className={s.cuerpo}>
              {p.cuerpo.map((b, i) =>
                b.h ? <h2 key={i}>{b.h}</h2> : b.lista ? <ul key={i}>{b.lista.map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{b.p}</p>,
              )}
            </div>
            <div className={s.cta}>
              <Flecha href="/simulador">Simular mi subsidio y cuota</Flecha>
              <Flecha href={waLink()}>Agendar visita</Flecha>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
