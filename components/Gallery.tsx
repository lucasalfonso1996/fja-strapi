"use client";

import Image from "next/image";
import { useState } from "react";
import { StrapiMedia } from "@/lib/types";
import { getImageFormat } from "@/lib/utils";

interface GalleryProps {
  images: StrapiMedia[];
}

export default function Gallery({ images }: GalleryProps) {
  const [selected, setSelected] = useState<number | null>(null);

  if (images.length === 0) return null;

  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-neutral-900 mb-6">Galería</h2>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.map((img, i) => {
          const fmt = getImageFormat(img, "medium");
          return (
            <button
              key={img.id}
              onClick={() => setSelected(i)}
              className="group relative aspect-video overflow-hidden bg-neutral-100 rounded-sm"
            >
              <Image
                src={fmt.url}
                alt={img.alternativeText ?? `Imagen ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-neutral-300 transition-colors"
            onClick={() => setSelected(null)}
            aria-label="Cerrar"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {selected > 0 && (
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-neutral-300 transition-colors"
              onClick={(e) => { e.stopPropagation(); setSelected(selected - 1); }}
              aria-label="Anterior"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          <div className="relative max-w-5xl max-h-[85vh] w-full h-full" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const img = images[selected];
              const fmt = getImageFormat(img, "large");
              return (
                <Image
                  src={fmt.url}
                  alt={img.alternativeText ?? `Imagen ${selected + 1}`}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              );
            })()}
          </div>

          {selected < images.length - 1 && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-neutral-300 transition-colors"
              onClick={(e) => { e.stopPropagation(); setSelected(selected + 1); }}
              aria-label="Siguiente"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <p className="absolute bottom-4 text-white/60 text-sm">
            {selected + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
