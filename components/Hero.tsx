import Image from "next/image";
import Link from "next/link";
import { StrapiMedia } from "@/lib/types";
import { getImageFormat } from "@/lib/utils";

interface HeroProps {
  backgroundImage?: StrapiMedia | null;
}

export default function Hero({ backgroundImage }: HeroProps) {
  const bg = backgroundImage ? getImageFormat(backgroundImage, "large") : null;

  return (
    <section className="relative min-h-[560px] md:min-h-[680px] flex items-center overflow-hidden bg-brand-dark">
      {/* Background image */}
      {bg && (
        <>
          <Image
            src={bg.url}
            alt="FJA — Ingeniería y Arquitectura"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-brand-dark/30" />
        </>
      )}
      {!bg && (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand to-brand-dark/80" />
      )}

      {/* Content */}
      <div className="relative z-10 container-max px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <p className="text-brand-light text-sm font-semibold uppercase tracking-widest mb-4">
            Desde 1998
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Ingeniería y Arquitectura de alcance internacional
          </h1>
          <p className="text-neutral-200 text-lg leading-relaxed mb-8">
            Somos una empresa argentina con presencia y proyección internacional que desde 1998
            brinda servicios de Ingeniería, Arquitectura, Construction Management,
            Consultoría, Auditoría y Dirección de Obras.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/#proyectos"
              className="px-7 py-3 bg-brand text-white font-semibold text-sm rounded-sm hover:bg-white hover:text-brand-dark transition-colors"
            >
              Ver proyectos
            </Link>
            <Link
              href="/#contacto"
              className="px-7 py-3 border border-white text-white font-semibold text-sm rounded-sm hover:bg-white hover:text-brand-dark transition-colors"
            >
              Contactanos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
