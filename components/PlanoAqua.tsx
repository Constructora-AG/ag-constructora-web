import { AQUA_ESPACIOS, AQUA_MUROS, AQUA_VANOS, PLANO_VB, type Espacio } from "@/lib/planos";

export function bbox(poly: string) {
  const pts = poly.split(" ").map((p) => p.split(",").map(Number));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x = Math.min(...xs), y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

const m = (n: number) => n.toFixed(2).replace(".", ",");
export const areaDe = (e: Espacio) => e.ancho * e.largo;

interface Props {
  idPrefix: string;
  conRenders?: boolean;
  activo?: string | null;
  interactivo?: boolean;
  onSelect?: (id: string) => void;
  onHover?: (id: string | null) => void;
  className?: string;
  titulo?: string;
}

/** Plano AQUA 46 m² en SVG. Lo usan el hero (animado) y el explorador (interactivo). */
export default function PlanoAqua({ idPrefix, conRenders, activo, interactivo, onSelect, onHover, className, titulo }: Props) {
  return (
    <svg
      viewBox={`0 0 ${PLANO_VB.w} ${PLANO_VB.h}`}
      className={className}
      role={interactivo ? "group" : "img"}
      aria-label={titulo ?? "Plano del apartamento AQUA de 46 metros cuadrados"}
    >
      <defs>
        <pattern id={`${idPrefix}-hatch`} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="14" stroke="var(--cota)" strokeWidth="2" opacity="0.35" />
        </pattern>
        {AQUA_ESPACIOS.map((e) => (
          <clipPath key={e.id} id={`${idPrefix}-clip-${e.id}`}>
            <polygon points={e.poly} />
          </clipPath>
        ))}
      </defs>

      {/* Suelo de cada espacio */}
      <g data-capa="suelos">
        {AQUA_ESPACIOS.map((e) => (
          <polygon
            key={e.id}
            points={e.poly}
            data-espacio={e.id}
            fill={activo === e.id ? `url(#${idPrefix}-hatch)` : "var(--blanco)"}
            stroke="none"
          />
        ))}
      </g>

      {conRenders && (
        <g data-capa="renders">
          {AQUA_ESPACIOS.filter((e) => e.render).map((e) => {
            const b = bbox(e.poly);
            return (
              <g key={e.id} clipPath={`url(#${idPrefix}-clip-${e.id})`} data-render={e.id}>
                <image href={e.render} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="xMidYMid slice" />
              </g>
            );
          })}
        </g>
      )}

      {/* Trazo guía: el boceto tenue sobre el que se dibuja */}
      <g data-capa="guia" stroke="var(--cota)" strokeWidth="2" strokeDasharray="10 8" fill="none" opacity="0.35">
        {AQUA_MUROS.map((mu, i) => (
          <polyline key={i} points={mu} />
        ))}
      </g>

      <g data-capa="vanos" stroke="var(--cota)" strokeWidth="5" fill="none">
        {AQUA_VANOS.map((v, i) => (
          <polyline key={i} points={v} />
        ))}
      </g>

      <g data-capa="muros" stroke="var(--grafito)" strokeWidth="16" strokeLinecap="square" strokeLinejoin="miter" fill="none">
        {AQUA_MUROS.map((mu, i) => (
          <polyline key={i} points={mu} />
        ))}
      </g>

      <g data-capa="etiquetas">
        {AQUA_ESPACIOS.map((e) => (
          <g key={e.id} data-etiqueta={e.id} style={{ pointerEvents: "none" }}>
            <text
              x={e.label[0]}
              y={e.label[1]}
              textAnchor="middle"
              fontFamily="var(--f-display)"
              fontWeight="800"
              fontSize={e.id === "balcon" || e.id === "labores" ? 26 : 34}
              style={{ fontStretch: "125%", textTransform: "uppercase" }}
              fill="var(--grafito)"
              stroke="var(--blanco)"
              strokeWidth="9"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {e.id === "principal" ? "Alc. principal" : e.nombre}
            </text>
            <text
              x={e.label[0]}
              y={e.label[1] + 32}
              textAnchor="middle"
              fontFamily="var(--f-mono)"
              fontSize="22"
              fill="var(--cota)"
              stroke="var(--blanco)"
              strokeWidth="7"
              paintOrder="stroke"
              strokeLinejoin="round"
            >
              {m(e.ancho)} × {m(e.largo)}
            </text>
          </g>
        ))}
      </g>

      {interactivo && (
        <g data-capa="zonas">
          {AQUA_ESPACIOS.map((e) => (
            <polygon
              key={e.id}
              points={e.poly}
              fill="transparent"
              stroke={activo === e.id ? "var(--cota)" : "transparent"}
              strokeWidth="6"
              strokeDasharray="16 10"
              tabIndex={0}
              role="button"
              aria-pressed={activo === e.id}
              aria-label={`${e.nombre}, ${m(e.ancho)} por ${m(e.largo)} metros`}
              style={{ cursor: "pointer", outline: "none" }}
              onClick={() => onSelect?.(e.id)}
              onMouseEnter={() => onHover?.(e.id)}
              onMouseLeave={() => onHover?.(null)}
              onFocus={() => onSelect?.(e.id)}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onSelect?.(e.id);
                }
              }}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
