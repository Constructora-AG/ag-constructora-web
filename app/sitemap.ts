import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/blog";
import { PROYECTOS } from "@/lib/proyectos";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/proyectos", "/simulador", "/comparar", "/como-comprar", "/nosotros", "/contacto", "/blog", "/privacidad", "/tratamiento-de-datos"];
  return [
    ...base.map((r) => ({ url: `${SITE.url}${r}`, priority: r === "" ? 1 : 0.7 })),
    ...PROYECTOS.map((p) => ({ url: `${SITE.url}/proyectos/${p.slug}`, priority: p.estado === "en-venta" ? 0.9 : 0.6 })),
    ...POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.fecha, priority: 0.5 })),
  ];
}
