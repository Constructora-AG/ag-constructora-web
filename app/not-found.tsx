import { Flecha, PageHead } from "@/components/ui";

export default function NotFound() {
  return (
    <PageHead
      eyebrow="Error 404"
      h1="No encontramos esta página"
      lead="Puede que la dirección haya cambiado con el nuevo sitio. Empieza por los proyectos o vuelve al inicio."
    >
      <Flecha href="/proyectos" claro>Ver proyectos</Flecha>
      <Flecha href="/" claro>Ir al inicio</Flecha>
    </PageHead>
  );
}
