import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import Gallery from "@/components/Gallery";
import { getProyectoBySlug, getMercados } from "@/lib/strapi";
import { getImageFormat } from "@/lib/utils";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const mercados = await getMercados().catch(() => []);
  return mercados.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const proyecto = await getProyectoBySlug(params.slug).catch(() => null);
  if (!proyecto) return {};
  return {
    title: proyecto.Titulo,
    description: `${proyecto.Titulo} — ${proyecto.Cliente}`,
    openGraph: proyecto.Portada
      ? {
          images: [
            {
              url: getImageFormat(proyecto.Portada, "large").url,
              width: proyecto.Portada.width,
              height: proyecto.Portada.height,
            },
          ],
        }
      : undefined,
  };
}

export default async function ProyectoPage({ params }: Props) {
  const proyecto = await getProyectoBySlug(params.slug).catch(() => null);
  if (!proyecto) notFound();

  const { Titulo, Cliente, Descripcion, Portada, Galeria, mercado } = proyecto;
  const portadaFmt = Portada ? getImageFormat(Portada, "large") : null;

  return (
    <>
      {/* Portada hero */}
      {portadaFmt && (
        <div className="relative w-full h-72 md:h-[480px] bg-neutral-900">
          <Image
            src={portadaFmt.url}
            alt={Portada?.alternativeText ?? Titulo}
            fill
            className="object-cover opacity-90"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 to-transparent" />
        </div>
      )}

      <article className="section-padding">
        <div className="container-max">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
            <Link href="/" className="hover:text-brand transition-colors">Inicio</Link>
            <span>›</span>
            {mercado && (
              <>
                <Link href={`/${mercado.slug}`} className="hover:text-brand transition-colors">
                  {mercado.Nombre}
                </Link>
                <span>›</span>
              </>
            )}
            <span className="text-neutral-600 truncate">{Titulo}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2">
              <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 mb-4 leading-tight">
                {Titulo}
              </h1>

              <div className="rich-text mt-6">
                {Descripcion && Descripcion.length > 0 && (
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  <BlocksRenderer content={Descripcion as any} />
                )}
              </div>

              {/* Gallery */}
              {Galeria && Galeria.length > 0 && (
                <div className="mt-12">
                  <Gallery images={Galeria} />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="bg-neutral-50 rounded-sm p-6 sticky top-28">
                <h2 className="font-heading text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4">
                  Ficha del proyecto
                </h2>

                <dl className="space-y-4">
                  <div>
                    <dt className="text-xs text-neutral-400 uppercase tracking-wide font-semibold mb-1">
                      Cliente
                    </dt>
                    <dd className="text-neutral-800 font-medium">{Cliente}</dd>
                  </div>

                  {mercado && (
                    <div>
                      <dt className="text-xs text-neutral-400 uppercase tracking-wide font-semibold mb-1">
                        Mercado
                      </dt>
                      <dd>
                        <Link
                          href={`/${mercado.slug}`}
                          className="inline-flex items-center gap-1 bg-brand text-white text-xs font-semibold px-3 py-1 rounded-full hover:bg-brand-dark transition-colors"
                        >
                          {mercado.Nombre}
                        </Link>
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 pt-6 border-t border-neutral-200">
                  <Link
                    href="/#contacto"
                    className="block w-full text-center px-5 py-3 bg-brand-dark text-white font-semibold text-sm rounded-sm hover:bg-brand transition-colors"
                  >
                    Consultanos
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
