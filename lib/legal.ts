import { readFileSync } from "node:fs";
import path from "node:path";

export type Bloque = { t: "h" | "p"; x: string };

/** Lee un texto legal del sitio anterior y lo convierte en títulos y párrafos. */
export function leerLegal(nombre: "aviso-de-privacidad" | "politica-de-datos"): Bloque[] {
  const raw = readFileSync(path.join(process.cwd(), "content", `${nombre}.txt`), "utf8");
  let lineas = raw.split("\n").map((l) => l.trim()).filter(Boolean);
  lineas = lineas.slice(1); // título de página

  // Quitar el índice (de la primera «INTRODUCCION» hasta la segunda)
  const a = lineas.indexOf("INTRODUCCION");
  const b = lineas.indexOf("INTRODUCCION", a + 1);
  if (a >= 0 && b > a) lineas = [...lineas.slice(0, a), ...lineas.slice(b)];

  return lineas.map((x) => {
    const esTitulo =
      /^CAP[IÍ]TULO/i.test(x) ||
      /^\d+\.\d+\s/.test(x) ||
      (x.length < 90 && x === x.toUpperCase() && /[A-ZÁÉÍÓÚÑ]/.test(x));
    return { t: esTitulo ? "h" : "p", x };
  });
}
