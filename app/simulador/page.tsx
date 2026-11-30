import type { Metadata } from "next";
import Simulador from "@/components/Simulador";
import { Cab, Flecha, PageHead } from "@/components/ui";
import { ECONOMIA, SITE, pesos } from "@/lib/site";
import s from "../paginas.module.css";

export const metadata: Metadata = {
  title: "Simulador de subsidio Mi Casa Ya y cuota mensual",
  description: "Calcula cuánto te puede dar Mi Casa Ya y tu caja de compensación, cuánto presta el banco y tu cuota mensual estimada para AQUA o La Fontana en Soledad.",
  alternates: { canonical: "/simulador" },
};

export default async function SimuladorPage({ searchParams }: PageProps<"/simulador">) {
  const { p } = await searchParams;
  const S = ECONOMIA.subsidio;
  return (
    <>
      <PageHead
        eyebrow={`Salario mínimo ${ECONOMIA.anio}: ${pesos(ECONOMIA.smmlv)}`}
        h1="Simula tu subsidio y tu cuota"
        lead="Con tus ingresos, tu grupo del Sisbén y tu ahorro calculamos cuánto cubren los subsidios, cuánto prestaría el banco y la cuota mensual estimada."
      />
      <section className="section">
        <div className="wrap">
          <Simulador inicial={typeof p === "string" ? p : undefined} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Cab eyebrow="Cómo calculamos" titulo="Los valores de referencia" />
          <div className={s.notas} data-reveal>
            <div>
              <h3>Mi Casa Ya</h3>
              <p>Para hogares con ingresos de hasta 4 salarios mínimos, clasificados en el Sisbén IV, sin vivienda propia y que compren vivienda nueva VIS o VIP.</p>
              <ul>
                <li>Sisbén A1 a C8: {S.sisbenAltoSmmlv} SMMLV ({pesos(S.sisbenAltoSmmlv * ECONOMIA.smmlv)})</li>
                <li>Sisbén C9 a D20: {S.sisbenMedioSmmlv} SMMLV ({pesos(S.sisbenMedioSmmlv * ECONOMIA.smmlv)})</li>
              </ul>
              <Flecha href={SITE.miCasaYa}>Consultar en Minvivienda</Flecha>
            </div>
            <div>
              <h3>Caja de compensación</h3>
              <p>Si estás afiliado, tu caja puede darte un subsidio adicional. Con ingresos de hasta 2 salarios mínimos, los dos subsidios pueden sumar hasta {S.topeCombinadoSmmlv} SMMLV. El monto exacto lo define cada caja.</p>
            </div>
            <div>
              <h3>Crédito</h3>
              <p>
                Tasa de referencia de {(ECONOMIA.credito.tasaEA * 100).toFixed(1).replace(".", ",")} % efectivo anual, financiación de hasta el {ECONOMIA.credito.financiacionMax * 100} % del valor
                y una cuota que no supere el {ECONOMIA.credito.cuotaMaxIngreso * 100} % de los ingresos del hogar. Tu banco te dará las condiciones reales.
              </p>
              <Flecha href="/como-comprar">Ver el proceso de compra</Flecha>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
