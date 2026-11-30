"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PlanoAqua from "./PlanoAqua";
import { ECONOMIA, pesos } from "@/lib/site";
import s from "./HeroPlano.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function HeroPlano() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.final = "true";
      return;
    }

    const ctx = gsap.context(() => {
      const muros = gsap.utils.toArray<SVGPolylineElement>('[data-capa="muros"] polyline');
      muros.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set('[data-capa="vanos"], [data-capa="suelos"]', { opacity: 0 });
      gsap.set("[data-etiqueta]", { opacity: 0 });
      gsap.set("[data-render]", { opacity: 0 });
      gsap.set("[data-render] image", { scale: 1.08, transformOrigin: "50% 50%", transformBox: "fill-box" });
      gsap.set(`.${s.pie}`, { opacity: 0 });

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
        })
        .to(muros, { strokeDashoffset: 0, duration: 3, stagger: 0.25 })
        .to('[data-capa="vanos"], [data-capa="suelos"]', { opacity: 1, duration: 0.6 }, "-=0.6")
        .to("[data-etiqueta]", { opacity: 1, duration: 0.8, stagger: 0.08 })
        .to("[data-render]", { opacity: 1, duration: 0.7, stagger: 0.4 }, "+=0.2")
        .to("[data-render] image", { scale: 1, duration: 0.9, stagger: 0.4 }, "<")
        .to(`.${s.pie}`, { opacity: 1, duration: 0.5 })
        .to({}, { duration: 0.6 });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={s.hero} aria-labelledby="hero-titulo">
      <div className={s.sticky}>
        <div className={s.texto}>
          <h1 id="hero-titulo" className="display d-xl">Apartamentos en Soledad, Atlántico</h1>
          <p className={`lead ${s.lead}`}>
            Vivienda de interés social y prioritario en Reservas del Manantial. Este es el plano de un apartamento de AQUA:
            46 m², dos alcobas y balcón.
          </p>
          <div className={s.ctas}>
            <Link href="/proyectos" className="btn">Ver proyectos en venta</Link>
            <Link href="/simulador" className="btn btn--linea">Calcular mi cuota</Link>
          </div>
        </div>

        <figure className={s.lienzo}>
          <PlanoAqua idPrefix="hero" conRenders className={s.svg} />
          <figcaption className={s.pie}>
            AQUA Club Residencial · 46 m² · desde {pesos(90 * ECONOMIA.smmlv)}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
