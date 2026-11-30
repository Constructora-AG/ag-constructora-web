"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import s from "./cine.module.css";

gsap.registerPlugin(ScrollTrigger);

/** El video entra a la sala de AQUA; el marco crece hasta la pantalla completa. */
export default function Interior() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(`.${s.interiorMarco}`, { clipPath: "inset(12% 18% 12% 18% round 6px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "top top", scrub: 0.8 },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={s.interior} data-tono="oscuro" aria-labelledby="int-titulo">
      <div className={s.interiorMarco}>
        <video src="/video/aqua-sala.mp4" poster="/img/wp/aqua-living_08.webp" autoPlay muted loop playsInline aria-hidden />
        <div className={s.interiorTxt}>
          <h2 id="int-titulo" className={s.titGrande}>Entra a un apartamento de AQUA</h2>
          <p>46 m², dos alcobas, balcón y un espacio múltiple. Recorre el plano real espacio por espacio.</p>
          <Link href="/proyectos/aqua" className={s.linkClaro}>Ver el plano interactivo</Link>
        </div>
      </div>
    </section>
  );
}
