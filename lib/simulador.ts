import { ECONOMIA } from "./site";

export type Sisben = "A1-C8" | "C9-D20" | "otro" | "nose";

export interface Entrada {
  precioSmmlv: number;
  ingreso: number; // ingreso mensual del hogar en COP
  sisben: Sisben;
  caja: boolean; // afiliado a caja de compensación
  ahorro: number; // ahorro + cesantías disponibles
  plazoAnios: number;
}

export interface Resultado {
  precio: number;
  ingresoSmmlv: number;
  miCasaYa: number;
  miCasaYaNota: string;
  caja: number;
  cajaNota: string;
  subsidios: number;
  ahorro: number;
  credito: number;
  creditoMax: number;
  faltante: number; // lo que aún hace falta de cuota inicial
  cuota: number;
  capacidad: number; // 30 % del ingreso
  ingresoMinimo: number;
  viable: boolean;
}

const S = ECONOMIA.smmlv;

export function cuotaMensual(monto: number, tasaEA: number, anios: number) {
  if (monto <= 0) return 0;
  const i = Math.pow(1 + tasaEA, 1 / 12) - 1;
  const n = anios * 12;
  return (monto * i) / (1 - Math.pow(1 + i, -n));
}

export function simular(e: Entrada): Resultado {
  const { subsidio, credito: cr } = ECONOMIA;
  const precio = e.precioSmmlv * S;
  const ingresoSmmlv = e.ingreso / S;

  // Mi Casa Ya: hogares hasta 4 SMMLV con Sisbén IV hasta D20
  let mcySmmlv = 0;
  let miCasaYaNota = "";
  if (ingresoSmmlv > 4) {
    miCasaYaNota = "Con ingresos de más de 4 salarios mínimos no aplica Mi Casa Ya.";
  } else if (e.sisben === "A1-C8") {
    mcySmmlv = subsidio.sisbenAltoSmmlv;
    miCasaYaNota = `Sisbén A1 a C8: hasta ${subsidio.sisbenAltoSmmlv} salarios mínimos.`;
  } else if (e.sisben === "C9-D20") {
    mcySmmlv = subsidio.sisbenMedioSmmlv;
    miCasaYaNota = `Sisbén C9 a D20: hasta ${subsidio.sisbenMedioSmmlv} salarios mínimos.`;
  } else if (e.sisben === "nose") {
    miCasaYaNota = "Consulta tu grupo en el Sisbén para saber cuánto te puede dar Mi Casa Ya.";
  } else {
    miCasaYaNota = "Sin clasificación en Sisbén IV hasta D20 no aplica Mi Casa Ya.";
  }

  // Caja de compensación (concurrente)
  let cajaSmmlv = 0;
  let cajaNota = "";
  if (!e.caja) {
    cajaNota = "Si estás afiliado a una caja de compensación, puedes sumar su subsidio.";
  } else if (ingresoSmmlv <= 2) {
    cajaSmmlv = Math.min(subsidio.cajaHasta2Smmlv, Math.max(0, subsidio.topeCombinadoSmmlv - mcySmmlv));
    cajaNota = "Con ingresos de hasta 2 salarios mínimos, la caja puede sumar hasta completar 50 entre los dos subsidios.";
  } else if (ingresoSmmlv <= 4) {
    cajaSmmlv = subsidio.cajaHasta4Smmlv;
    cajaNota = "Estimado conservador: el monto exacto lo define tu caja según tus ingresos.";
  } else {
    cajaNota = "Con ingresos de más de 4 salarios mínimos la caja no otorga subsidio de vivienda.";
  }

  const miCasaYa = mcySmmlv * S;
  const caja = cajaSmmlv * S;
  const subsidios = Math.min(miCasaYa + caja, precio);
  const ahorro = Math.max(0, e.ahorro);
  const necesario = Math.max(0, precio - subsidios - ahorro);
  const creditoMax = precio * cr.financiacionMax;
  const credito = Math.min(necesario, creditoMax);
  const faltante = Math.max(0, necesario - creditoMax);
  const cuota = cuotaMensual(credito, cr.tasaEA, e.plazoAnios);
  const capacidad = e.ingreso * cr.cuotaMaxIngreso;
  const ingresoMinimo = cuota / cr.cuotaMaxIngreso;
  const viable = faltante === 0 && cuota <= capacidad + 1;

  return {
    precio, ingresoSmmlv, miCasaYa, miCasaYaNota, caja, cajaNota, subsidios, ahorro,
    credito, creditoMax, faltante, cuota, capacidad, ingresoMinimo, viable,
  };
}
