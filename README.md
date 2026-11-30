# AG Constructora · sitio web (rediseño «Plano vivo»)

Next.js 16 (App Router) + GSAP/ScrollTrigger + Lenis. Reemplaza el WordPress/Elementor de agconstructora.com.

```bash
npm run dev      # http://localhost:3000
npm run build
```

## Dónde se edita qué

| Qué | Archivo |
| --- | --- |
| WhatsApp, teléfonos, correo, portal clientes | `lib/site.ts` → `SITE` |
| Salario mínimo, reglas de subsidio, tasa, plazos | `lib/site.ts` → `ECONOMIA` |
| Proyectos (cifras, precios en SMMLV, amenidades, tipologías, galería) | `lib/proyectos.ts` |
| Plano interactivo de AQUA (espacios, medidas, renders) | `lib/planos.ts` |
| Artículos del blog | `lib/blog.ts` |
| Textos legales | `content/*.txt` |
| Redirecciones desde las URL del WordPress | `next.config.ts` |

## Pendientes por confirmar con AG
- Precios: se muestran en SMMLV × salario 2026 (AQUA 90, La Fontana 99). Cascada Real sin precio.
- La Fontana: el WP decía 500 unidades/15 torres; se usa 480/12 (versión más reciente).
- 90.469 m² (dato anterior) no cuadra con la suma por proyecto (87.468 m², San Antonio sin dato).
- Pin exacto de la sala de ventas (`SITE.geo`) y estimado de subsidio de caja (`ECONOMIA.subsidio.caja*`).
- Aviso de privacidad heredado menciona «Grupo Bolívar» y la URL /pqrs, que ya no existe.
