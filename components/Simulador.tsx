"use client";

import { useMemo, useState } from "react";
import { ECONOMIA, SITE, numero, pesos, waLink } from "@/lib/site";
import { simular, type Sisben } from "@/lib/simulador";
import { PROYECTOS } from "@/lib/proyectos";
import { WaIcon } from "./WhatsAppFlotante";
import s from "./Simulador.module.css";

const OPCIONES = PROYECTOS.filter((p) => p.precioSmmlv && p.estado === "en-venta");
const SISBEN: { v: Sisben; l: string }[] = [
  { v: "A1-C8", l: "A1 a C8" },
  { v: "C9-D20", l: "C9 a D20" },
  { v: "otro", l: "D21 o sin Sisbén" },
  { v: "nose", l: "No sé" },
];
const PERFIL = ["Empleado", "Independiente", "Pensionado", "Fuerzas militares / Policía", "Ama de casa"];

export default function Simulador({ inicial = "aqua", compacto = false }: { inicial?: string; compacto?: boolean }) {
  const [slug, setSlug] = useState(OPCIONES.some((o) => o.slug === inicial) ? inicial : OPCIONES[0].slug);
  const [ingreso, setIngreso] = useState(3_000_000);
  const [sisben, setSisben] = useState<Sisben>("C9-D20");
  const [caja, setCaja] = useState(true);
  const [ahorro, setAhorro] = useState(8_000_000);
  const [plazo, setPlazo] = useState(20);
  const [perfil, setPerfil] = useState("Empleado");
  const [aprobado, setAprobado] = useState<"si" | "no" | "tramite">("no");

  const p = OPCIONES.find((o) => o.slug === slug)!;
  const r = useMemo(
    () => simular({ precioSmmlv: p.precioSmmlv!, ingreso, sisben, caja, ahorro, plazoAnios: plazo }),
    [p, ingreso, sisben, caja, ahorro, plazo],
  );

  const tramos = [
    { k: "mcy", l: "Mi Casa Ya", v: r.miCasaYa },
    { k: "caja", l: "Caja de compensación", v: r.caja },
    { k: "ahorro", l: "Tu ahorro", v: Math.min(r.ahorro, Math.max(0, r.precio - r.subsidios)) },
    { k: "credito", l: "Crédito", v: r.credito },
    { k: "falta", l: "Te falta", v: r.faltante },
  ].filter((t) => t.v > 0);

  const mensaje = [
    `Hola, hice la simulación en la web para ${p.nombre}.`,
    `Ingreso del hogar: ${pesos(ingreso)} · Sisbén: ${SISBEN.find((x) => x.v === sisben)?.l} · Caja: ${caja ? "sí" : "no"}`,
    `Ahorro: ${pesos(ahorro)} · Plazo: ${plazo} años`,
    `Soy ${perfil.toLowerCase()} · Crédito aprobado: ${aprobado === "si" ? "sí" : aprobado === "tramite" ? "en trámite" : "no"}`,
    `Cuota estimada: ${pesos(r.cuota)}. Quiero agendar una visita.`,
  ].join("\n");

  return (
    <div className={`${s.sim} ${compacto ? s.compacto : ""}`}>
      <form className={s.entradas} onSubmit={(e) => e.preventDefault()} aria-label="Datos para simular">
        <fieldset className="campo">
          <legend>Proyecto</legend>
          <div className="chips">
            {OPCIONES.map((o) => (
              <label key={o.slug} className="chip">
                <input type="radio" name="proyecto" checked={slug === o.slug} onChange={() => setSlug(o.slug)} />
                {o.corto} · {o.tipo}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="campo">
          <label htmlFor="sim-ingreso">Ingreso mensual del hogar</label>
          <div className={s.rangoVal}>
            <strong>{pesos(ingreso)}</strong>
            <span className="mono cota-txt">{numero(ingreso / ECONOMIA.smmlv, 1)} salarios mínimos</span>
          </div>
          <input id="sim-ingreso" className={s.rango} type="range" min={1_000_000} max={9_000_000} step={50_000}
            value={ingreso} onChange={(e) => setIngreso(+e.target.value)} />
          <span className={s.ayuda}>Suma lo que ganan las personas que van a comprar juntas.</span>
        </div>

        <fieldset className="campo">
          <legend>Grupo del Sisbén IV</legend>
          <div className="chips">
            {SISBEN.map((o) => (
              <label key={o.v} className="chip">
                <input type="radio" name="sisben" checked={sisben === o.v} onChange={() => setSisben(o.v)} />
                {o.l}
              </label>
            ))}
          </div>
          <a className={s.ayuda} href={SITE.sisben} target="_blank" rel="noopener">Consulta tu grupo en sisben.gov.co ↗</a>
        </fieldset>

        <fieldset className="campo">
          <legend>¿Estás afiliado a una caja de compensación?</legend>
          <div className="chips">
            <label className="chip"><input type="radio" name="caja" checked={caja} onChange={() => setCaja(true)} />Sí</label>
            <label className="chip"><input type="radio" name="caja" checked={!caja} onChange={() => setCaja(false)} />No</label>
          </div>
        </fieldset>

        <div className="campo">
          <label htmlFor="sim-ahorro">Ahorro y cesantías disponibles</label>
          <div className={s.rangoVal}><strong>{pesos(ahorro)}</strong></div>
          <input id="sim-ahorro" className={s.rango} type="range" min={0} max={60_000_000} step={500_000}
            value={ahorro} onChange={(e) => setAhorro(+e.target.value)} />
        </div>

        <fieldset className="campo">
          <legend>Plazo del crédito</legend>
          <div className="chips">
            {ECONOMIA.credito.plazosAnios.map((a) => (
              <label key={a} className="chip">
                <input type="radio" name="plazo" checked={plazo === a} onChange={() => setPlazo(a)} />
                {a} años
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      <div className={s.salida} aria-live="polite">
        <div className={s.hoja}>
          <div className={s.encab}>
            <span className="mono">Hoja de cálculo · {p.nombre}</span>
            <span className="mono cota-txt">{p.precioSmmlv} SMMLV = {pesos(r.precio)}</span>
          </div>

          <p className="mono">Cuota mensual estimada</p>
          <p className={s.cuota}>{pesos(r.cuota)}</p>
          <p className={s.veredicto} data-ok={r.viable}>
            {r.faltante > 0
              ? `Te faltan ${pesos(r.faltante)} de cuota inicial: el banco presta hasta el ${ECONOMIA.credito.financiacionMax * 100} % del valor.`
              : r.viable
                ? `La cuota cabe en el 30 % de tus ingresos (${pesos(r.capacidad)}).`
                : `La cuota supera el 30 % de tus ingresos. Con este plazo necesitarías ingresos de ${pesos(r.ingresoMinimo)}, o más ahorro o un plazo más largo.`}
          </p>

          {/* Barra acotada: cómo se paga el apartamento */}
          <div className={s.barraWrap} aria-hidden>
            <div className={s.cotaTotal}><i />{pesos(r.precio)}<i /></div>
            <div className={s.barra}>
              {tramos.map((t) => (
                <span key={t.k} className={s[t.k]} style={{ flexGrow: t.v }} title={`${t.l}: ${pesos(t.v)}`} />
              ))}
            </div>
          </div>

          <dl className={s.desglose}>
            {[
              { k: "mcy", l: "Subsidio Mi Casa Ya", v: r.miCasaYa, n: r.miCasaYaNota },
              { k: "caja", l: "Subsidio de caja", v: r.caja, n: r.cajaNota },
              { k: "ahorro", l: "Ahorro y cesantías", v: r.ahorro },
              { k: "credito", l: `Crédito a ${plazo} años`, v: r.credito, n: `Tasa de referencia ${numero(ECONOMIA.credito.tasaEA * 100, 1)} % E.A.` },
              ...(r.faltante > 0 ? [{ k: "falta", l: "Cuota inicial que falta", v: r.faltante }] : []),
            ].map((f) => (
              <div key={f.k}>
                <dt><span className={`${s.swatch} ${s[f.k]}`} />{f.l}</dt>
                <dd>{pesos(f.v)}</dd>
                {f.n && <p className={s.nota}>{f.n}</p>}
              </div>
            ))}
          </dl>
        </div>

        <div className={s.cierre}>
          <p className="mono">Para que el asesor te atienda más rápido</p>
          <div className={s.extra}>
            <label className="campo">
              <span className="mono">Eres</span>
              <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
                {PERFIL.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="campo">
              <span className="mono">Crédito aprobado</span>
              <select value={aprobado} onChange={(e) => setAprobado(e.target.value as typeof aprobado)}>
                <option value="no">No</option>
                <option value="tramite">En trámite</option>
                <option value="si">Sí</option>
              </select>
            </label>
          </div>
          <a className="btn btn--verde" href={waLink(mensaje)} target="_blank" rel="noopener">
            <WaIcon /> Enviar mi simulación por WhatsApp
          </a>
          <p className={s.legal}>
            Cálculo orientativo con salario mínimo {ECONOMIA.anio} de {pesos(ECONOMIA.smmlv)}. El subsidio lo asigna
            Minvivienda o tu caja y el crédito lo aprueba el banco; en la sala de ventas revisamos tu caso con los valores vigentes.
          </p>
        </div>
      </div>
    </div>
  );
}
