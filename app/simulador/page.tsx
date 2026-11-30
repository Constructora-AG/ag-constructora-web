import type { Metadata } from "next";
import Link from "next/link";
import Simulador from "@/components/Simulador";
import { Cajetin, PageHead } from "@/components/ui";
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
        num="C-01"
        titulo="Cálculo de cuota"
        dato={`SMMLV ${ECONOMIA.anio}: ${pesos(ECONOMIA.smmlv)}`}
        h1={<>Simula tu<br />subsidio y cuota</>}
        lead="Con tus ingresos, tu grupo del Sisbén y tu ahorro calculamos cuánto cubren los subsidios, cuánto prestaría el banco y la cuota mensual estimada."
      />
      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Simulador inicial={typeof p === "string" ? p : undefined} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <Cajetin num="C-02" titulo="Cómo calculamos" dato="Valores de referencia" />
          <div className={s.notas}>
            <div>
              <h2 className="display d-s">Mi Casa Ya</h2>
              <p>Para hogares con ingresos de hasta 4 salarios mínimos, clasificados en el Sisbén IV, que no tengan vivienda propia y compren vivienda nueva VIS o VIP.</p>
              <ul>
                <li>Sisbén A1 a C8: {S.sisbenAltoSmmlv} SMMLV ({pesos(S.sisbenAltoSmmlv * ECONOMIA.smmlv)})</li>
                <li>Sisbén C9 a D20: {S.sisbenMedioSmmlv} SMMLV ({pesos(S.sisbenMedioSmmlv * ECONOMIA.smmlv)})</li>
              </ul>
              <a href={SITE.miCasaYa} target="_blank" rel="noopener" className="link-cota">Consultar en Minvivienda ↗</a>
            </div>
            <div>
              <h2 className="display d-s">Caja de compensación</h2>
              <p>Si estás afiliado, tu caja puede darte un subsidio adicional. Con ingresos de hasta 2 salarios mínimos, los dos subsidios pueden sumar hasta {S.topeCombinadoSmmlv} SMMLV. El monto exacto lo define cada caja.</p>
            </div>
            <div>
              <h2 className="display d-s">Crédito</h2>
              <p>
                Usamos una tasa de referencia de {(ECONOMIA.credito.tasaEA * 100).toFixed(1).replace(".", ",")} % efectivo anual, financiación de hasta el {ECONOMIA.credito.financiacionMax * 100} % del valor
                y una cuota que no supere el {ECONOMIA.credito.cuotaMaxIngreso * 100} % de los ingresos del hogar. Tu banco te dará las condiciones reales.
              </p>
              <Link href="/como-comprar" className="link-cota">Ver el proceso de compra →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
