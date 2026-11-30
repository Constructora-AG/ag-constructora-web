"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { numero } from "@/lib/site";
import { TOTALES } from "@/lib/proyectos";
import s from "./cine.module.css";

gsap.registerPlugin(ScrollTrigger);

/** Apertura: una ventana pequeña que se abre hasta llenar la pantalla. */
export default function Apertura() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el?.setAttribute("data-final", "true");
      return;
    }
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.8 } })
        .fromTo(`.${s.ventana}`, { clipPath: "inset(22% 54% 22% 9%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 })
        .fromTo(`.${s.ventana} img`, { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .to(`.${s.palabraIzq}`, { xPercent: -60, opacity: 0, duration: 0.7 }, 0)
        .to(`.${s.palabraDer}`, { xPercent: 60, opacity: 0, duration: 0.7 }, 0)
        .to(`.${s.desliza}`, { opacity: 0, duration: 0.2 }, 0.1)
        .fromTo(`.${s.aperturaTxt}`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35 }, 0.75)
        .to({}, { duration: 0.25 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={s.apertura} data-tono="oscuro" aria-labelledby="ap-titulo">
      <div className={s.aperturaSticky}>
        <div className={s.ventana}>
          <Image src="/img/hv/portal-torres.webp" alt="Torres de Portal de Soledad, proyecto entregado por AG Constructora" fill priority sizes="100vw" />
        </div>
        <p className={s.palabras} aria-hidden>
          <span className={s.palabraIzq}>Vivienda</span>
          <span className={s.palabraDer}>en Soledad</span>
        </p>
        <div className={s.aperturaTxt}>
          <h1 id="ap-titulo" className={s.apTitulo}>{numero(TOTALES.viviendas)} viviendas en el Caribe colombiano</h1>
          <p>Diseñamos, construimos y vendemos vivienda VIS y VIP en Soledad, Sabanagrande, Galapa y Santa Marta.</p>
          <div className={s.fila}>
            <Link href="#proyectos" className="btn btn--verde">Ver proyectos en venta</Link>
            <Link href="/simulador" className={s.linkClaro}>Calcular mi cuota</Link>
          </div>
        </div>
        <span className={s.desliza} aria-hidden>Desliza</span>
      </div>
    </section>
  );
}
