import type { Metadata } from "next";
import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import { getProyectosDestacados } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "FJA — Ingeniería y Arquitectura",
};

export default async function HomePage() {
  const proyectos = await getProyectosDestacados().catch(() => []);
  const heroImage = proyectos[0]?.Portada ?? null;

  return (
    <>
      <Hero backgroundImage={heroImage} />
      <StatsSection />

      {/* Featured projects */}
      <section id="proyectos" className="section-padding bg-white">
        <div className="container-max">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-brand text-sm font-semibold uppercase tracking-widest mb-2">
                Nuestro trabajo
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900">
                Proyectos destacados
              </h2>
            </div>
          </div>

          {proyectos.length === 0 ? (
            <p className="text-neutral-400 text-center py-16">
              No hay proyectos destacados disponibles en este momento.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {proyectos.map((proyecto) => (
                <ProjectCard key={proyecto.id} proyecto={proyecto} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Divider section */}
      <section className="section-padding bg-brand-dark text-white">
        <div className="container-max text-center">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-4">
            ¿Tenés un proyecto?
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6 max-w-2xl mx-auto">
            Trabajamos con empresas e instituciones en Argentina y el mundo
          </h2>
          <p className="text-blue-100 max-w-xl mx-auto mb-8">
            Más de 25 años de experiencia en proyectos de alta complejidad en los sectores
            de industria, energía, infraestructura y real estate.
          </p>
          <a
            href="#contacto"
            className="inline-block px-8 py-3 bg-white text-brand-dark font-semibold text-sm rounded-sm hover:bg-brand-light transition-colors"
          >
            Hablemos
          </a>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
