import Image from "next/image";
import Link from "next/link";
import { Proyecto } from "@/lib/types";
import { getImageFormat } from "@/lib/utils";

interface ProjectCardProps {
  proyecto: Proyecto;
}

export default function ProjectCard({ proyecto }: ProjectCardProps) {
  const { Titulo, Cliente, slug, Portada, mercado } = proyecto;

  const image = Portada ? getImageFormat(Portada, "small") : null;

  return (
    <Link
      href={`/proyecto/${slug}`}
      className="group flex flex-col bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-neutral-100"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-neutral-100">
        {image ? (
          <Image
            src={image.url}
            alt={Portada?.alternativeText ?? Titulo}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-neutral-200 flex items-center justify-center">
            <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        {mercado && (
          <span className="absolute top-3 left-3 bg-brand text-white text-xs font-semibold px-3 py-1 uppercase tracking-wide">
            {mercado.Nombre}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-1 flex-1">
        <h3 className="font-heading font-semibold text-neutral-900 text-base leading-snug group-hover:text-brand transition-colors line-clamp-2">
          {Titulo}
        </h3>
        <p className="text-sm text-neutral-500 mt-1 line-clamp-1">{Cliente}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:gap-2 transition-all">
          Ver proyecto
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
