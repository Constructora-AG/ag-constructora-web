"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PlanoAqua from "./PlanoAqua";
import { ECONOMIA, pesos } from "@/lib/site";
import s from "./HeroPlano.module.css";

gsap.registerPlugin(ScrollTrigger);

const FASES = ["Trazando muros", "Acotando espacios", "Amoblando", "Listo para habitar"];

export default function HeroPlano() {
  const root = useRef<HTMLElement>(null);
  const [fase, setFase] = useState(0);
  const [pct, setPct] = useState(0);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      el.dataset.final = "true";
      return;
    }

    const ctx = gsap.context(() => {
      const muros = gsap.utils.toArray<SVGPolylineElement>('[data-capa="muros"] polyline');
      muros.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      gsap.set('[data-capa="vanos"]', { opacity: 0 });
      gsap.set('[data-capa="suelos"]', { opacity: 0 });
      gsap.set("[data-etiqueta]", { opacity: 0, y: 12 });
      gsap.set("[data-render]", { opacity: 0 });
      gsap.set("[data-render] image", { scale: 1.12, transformOrigin: "50% 50%", transformBox: "fill-box" });
      gsap.set(`.${s.sello}`, { opacity: 0, scale: 1.3, rotate: -8 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate: (st) => {
            const p = st.progress;
            setPct(Math.round(p * 100));
            setFase(p < 0.32 ? 0 : p < 0.48 ? 1 : p < 0.86 ? 2 : 3);
          },
        },
      });

      tl.to(muros, { strokeDashoffset: 0, duration: 3, stagger: 0.25 })
        .to('[data-capa="vanos"]', { opacity: 1, duration: 0.5 }, "-=0.6")
        .to('[data-capa="suelos"]', { opacity: 1, duration: 0.6 }, "<")
        .to("[data-etiqueta]", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 })
        .to("[data-render]", { opacity: 1, duration: 0.7, stagger: 0.45 }, "+=0.2")
        .to("[data-render] image", { scale: 1, duration: 0.9, stagger: 0.45 }, "<")
        .to(`.${s.sello}`, { opacity: 1, scale: 1, rotate: -4, duration: 0.5, ease: "back.out(2)" })
        .to({}, { duration: 0.6 });
    }, el);

    return () => ctx.revert();
  }, []);

  const precio = 90 * ECONOMIA.smmlv;

  return (
    <section ref={root} className={s.hero} aria-labelledby="hero-titulo">
      <div className={s.sticky}>
        <div className={s.texto}>
          <p className="mono cota-txt">Plano real · AQUA Club Residencial · 46 m²</p>
          <h1 id="hero-titulo" className="display d-xl">
            Del plano
            <br />a tus llaves
          </h1>
          <p className={`lead ${s.lead}`}>
            Apartamentos VIS y VIP en Reservas del Manantial, Soledad. Desliza: este plano se dibuja y se amobla con los
            renders reales del proyecto.
          </p>
          <div className={s.ctas}>
            <Link href="/proyectos" className="btn">Ver proyectos en venta</Link>
            <Link href="/simulador" className="btn btn--linea">Calcular mi cuota</Link>
          </div>

          <div className={s.lectura} aria-hidden>
            <div className={s.barra}><span style={{ width: `${pct}%` }} /></div>
            <div className={s.fases}>
              {FASES.map((f, i) => (
                <span key={f} data-on={i <= fase}>{f}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={s.lienzo}>
          <span className={`${s.cota} ${s.cotaH}`} aria-hidden><i />Plano arquitectónico · escala gráfica<i /></span>
          <PlanoAqua idPrefix="hero" conRenders className={s.svg} />
          <div className={s.sello}>
            <span className="mono">AQUA · VIP</span>
            <strong>46 m²</strong>
            <span className="mono">90 SMMLV ≈ {pesos(precio)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
