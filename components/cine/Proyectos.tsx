"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ESTADO_LABEL, proyecto } from "@/lib/proyectos";
import { ECONOMIA, numero, pesos } from "@/lib/site";
import s from "./cine.module.css";

gsap.registerPlugin(ScrollTrigger);

const SLIDES = [
  { slug: "aqua", img: "/img/hv/aqua-aereo-render.webp" },
  { slug: "la-fontana", img: "/img/hv/fontana-piscina-render.webp" },
  { slug: "cascada-real", img: "/img/hv/cascada-aereo.webp" },
];

/** Proyectos en venta: recorrido horizontal a pantalla completa. */
export default function Proyectos() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
      const pista = el.querySelector<HTMLElement>(`.${s.pista}`)!;
      const slides = gsap.utils.toArray<HTMLElement>(`.${s.slide}`, el);
      const tween = gsap.to(pista, {
        x: () => -(pista.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: () => `+=${pista.scrollWidth - window.innerWidth}`, pin: true, scrub: 0.8, invalidateOnRefresh: true },
      });
      slides.forEach((sl) => {
        gsap.fromTo(sl.querySelector("img"), { scale: 1.18 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: sl, containerAnimation: tween, start: "left right", end: "left left", scrub: true },
        });
        gsap.fromTo(sl.querySelector(`.${s.nombre}`), { xPercent: 30 }, {
          xPercent: 0, ease: "none",
          scrollTrigger: { trigger: sl, containerAnimation: tween, start: "left right", end: "left left", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className={s.proyectos} data-tono="oscuro" id="proyectos" aria-label="Proyectos en venta">
      <div className={s.pista}>
        {SLIDES.map((sl, i) => {
          const p = proyecto(sl.slug)!;
          return (
            <article key={p.slug} className={s.slide}>
              <Image src={sl.img} alt={p.nombre} fill sizes="100vw" />
              <div className={s.slideVelo} />
              <div className={s.slideArriba}>
                <span>{ESTADO_LABEL[p.estado]} · Reservas del Manantial</span>
                <span>{i + 1} / {SLIDES.length}</span>
              </div>
              <div className={s.slideAbajo}>
                <h2 className={s.nombre}>{p.corto}</h2>
                <div className={s.slideInfo}>
                  <p>{p.resumen}</p>
                  <dl>
                    <div><dt>Área</dt><dd>{p.areas?.map((a) => numero(a, a % 1 ? 2 : 0)).join(" y ")} m²</dd></div>
                    <div><dt>Alcobas</dt><dd>{p.alcobas}</dd></div>
                    <div><dt>Precio</dt><dd>{p.precioSmmlv ? `desde ${pesos(p.precioSmmlv * ECONOMIA.smmlv)}` : "consultar"}</dd></div>
                  </dl>
                  <Link href={`/proyectos/${p.slug}`} className="btn btn--verde">Ver {p.corto}</Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
