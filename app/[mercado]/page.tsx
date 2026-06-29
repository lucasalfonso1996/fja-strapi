import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/ProjectCard";
import { getMercados, getMercadoBySlug, getProyectosByMercado } from "@/lib/strapi";

interface Props {
  params: { mercado: string };
}

export async function generateStaticParams() {
  const mercados = await getMercados().catch(() => []);
  return mercados.map((m) => ({ mercado: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const mercado = await getMercadoBySlug(params.mercado).catch(() => null);
  if (!mercado) return {};
  return {
    title: mercado.Nombre,
    description: `Proyectos de FJA en el sector ${mercado.Nombre}`,
  };
}

export default async function MercadoPage({ params }: Props) {
  const [mercado, proyectos] = await Promise.all([
    getMercadoBySlug(params.mercado).catch(() => null),
    getProyectosByMercado(params.mercado).catch(() => []),
  ]);

  if (!mercado) notFound();

  return (
    <>
      {/* Header section */}
      <section className="bg-brand-dark text-white section-padding">
        <div className="container-max">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3">
            Mercado
          </p>
          <h1 className="font-heading text-4xl md:text-5xl font-bold">{mercado.Nombre}</h1>
        </div>
      </section>

      {/* Projects grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          {proyectos.length === 0 ? (
            <p className="text-neutral-400 text-center py-16">
              No hay proyectos disponibles para este mercado.
            </p>
          ) : (
            <>
              <p className="text-neutral-500 mb-8">
                {proyectos.length} {proyectos.length === 1 ? "proyecto" : "proyectos"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {proyectos.map((proyecto) => (
                  <ProjectCard key={proyecto.id} proyecto={proyecto} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
