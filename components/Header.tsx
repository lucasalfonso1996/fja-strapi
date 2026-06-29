"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Mercado } from "@/lib/types";

interface HeaderProps {
  mercados: Mercado[];
}

export default function Header({ mercados }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-neutral-100 sticky top-0 z-50 shadow-sm">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/logo.svg"
              alt="FJA"
              width={100}
              height={36}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-700 mr-4">
              Mercados
            </span>
            {mercados.map((m) => (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-brand transition-colors rounded-sm hover:bg-brand-light"
              >
                {m.Nombre}
              </Link>
            ))}
            <Link
              href="/#contacto"
              className="ml-4 px-5 py-2 bg-brand text-white text-sm font-semibold rounded-sm hover:bg-brand-dark transition-colors"
            >
              Contacto
            </Link>
          </nav>

          {/* Mobile burger */}
          <button
            className="md:hidden p-2 text-neutral-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden border-t border-neutral-100 py-4 flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 px-2 mb-2">
              Mercados
            </p>
            {mercados.map((m) => (
              <Link
                key={m.slug}
                href={`/${m.slug}`}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-brand hover:bg-brand-light rounded-sm transition-colors"
              >
                {m.Nombre}
              </Link>
            ))}
            <Link
              href="/#contacto"
              onClick={() => setMenuOpen(false)}
              className="mt-3 mx-0 px-4 py-2 bg-brand text-white text-sm font-semibold rounded-sm hover:bg-brand-dark transition-colors text-center"
            >
              Contacto
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
