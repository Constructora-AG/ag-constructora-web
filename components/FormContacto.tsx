"use client";

import Link from "next/link";
import { useState } from "react";
import { PROYECTOS } from "@/lib/proyectos";
import { waLink } from "@/lib/site";
import s from "./FormContacto.module.css";

const PERFIL = ["Empleado(a)", "Independiente", "Pensionado(a)", "Ama de casa", "Fuerzas militares / Policía"];
const INGRESOS = ["Menos de 1 SMMLV", "1 SMMLV variable", "$1.000.000 a $2.000.000", "$2.001.000 a $4.000.000", "Más de $4.001.000"];
const RIESGO = ["Bien (sin reportes)", "Reportado con paz y salvo", "Reportado", "No tengo vida crediticia", "No sé"];

export default function FormContacto() {
  const [error, setError] = useState("");

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get("acepto")) {
      setError("Para escribirte necesitamos tu autorización de tratamiento de datos. Marca la casilla.");
      return;
    }
    setError("");
    const t = [
      `Hola, soy ${f.get("nombre")}. Me interesa ${f.get("proyecto")}.`,
      `Teléfono: ${f.get("telefono")}`,
      `Perfil: ${f.get("perfil")} · Ingresos: ${f.get("ingresos")}`,
      `Centrales de riesgo: ${f.get("riesgo")} · Crédito aprobado: ${f.get("credito")}`,
      f.get("mensaje") ? `Mensaje: ${f.get("mensaje")}` : "",
    ].filter(Boolean).join("\n");
    window.open(waLink(t), "_blank", "noopener");
  }

  return (
    <form className={s.form} onSubmit={enviar} noValidate={false}>
      <div className={s.fila}>
        <label className="campo"><span className="mono">Nombre</span><input name="nombre" required autoComplete="name" /></label>
        <label className="campo"><span className="mono">Teléfono / WhatsApp</span><input name="telefono" required type="tel" autoComplete="tel" inputMode="tel" /></label>
      </div>
      <label className="campo">
        <span className="mono">Proyecto de interés</span>
        <select name="proyecto" defaultValue="AQUA Club Residencial">
          {PROYECTOS.filter((p) => p.estado !== "entregado").map((p) => <option key={p.slug}>{p.nombre}</option>)}
          <option>Aún no sé</option>
        </select>
      </label>
      <div className={s.fila}>
        <label className="campo"><span className="mono">¿Qué tipo de cliente eres?</span>
          <select name="perfil">{PERFIL.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="campo"><span className="mono">Ingresos mensuales</span>
          <select name="ingresos" defaultValue={INGRESOS[2]}>{INGRESOS.map((x) => <option key={x}>{x}</option>)}</select></label>
      </div>
      <div className={s.fila}>
        <label className="campo"><span className="mono">Centrales de riesgo</span>
          <select name="riesgo">{RIESGO.map((x) => <option key={x}>{x}</option>)}</select></label>
        <label className="campo"><span className="mono">¿Tienes crédito aprobado?</span>
          <select name="credito"><option>No</option><option>Sí</option><option>En trámite</option></select></label>
      </div>
      <label className="campo"><span className="mono">Mensaje (opcional)</span><textarea name="mensaje" rows={3} /></label>
      <label className={s.acepto}>
        <input type="checkbox" name="acepto" />
        <span>Autorizo el tratamiento de mis datos según la <Link href="/tratamiento-de-datos">política de tratamiento de datos</Link>.</span>
      </label>
      {error && <p className={s.error} role="alert">{error}</p>}
      <button className="btn btn--verde" type="submit">Enviar por WhatsApp</button>
    </form>
  );
}
