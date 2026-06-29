"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contacto" className="section-padding bg-neutral-50">
      <div className="container-max">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-neutral-900 mb-2">
            Contacto
          </h2>
          <p className="text-neutral-500 mb-8">
            Completá el formulario y nos ponemos en contacto a la brevedad.
          </p>

          {submitted ? (
            <div className="bg-brand-light border border-brand text-brand-dark rounded-sm p-8 text-center">
              <svg
                className="w-12 h-12 text-brand mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-heading font-bold text-xl mb-2">¡Gracias por tu mensaje!</h3>
              <p className="text-neutral-600">Te contactaremos a la brevedad.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-neutral-700 mb-1">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full border border-neutral-200 rounded-sm px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                />
              </div>
              <div>
                <label htmlFor="apellido" className="block text-sm font-medium text-neutral-700 mb-1">
                  Apellido
                </label>
                <input
                  id="apellido"
                  name="apellido"
                  type="text"
                  required
                  placeholder="Tu apellido"
                  className="w-full border border-neutral-200 rounded-sm px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@email.com"
                  className="w-full border border-neutral-200 rounded-sm px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="mensaje" className="block text-sm font-medium text-neutral-700 mb-1">
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={5}
                  required
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full border border-neutral-200 rounded-sm px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors resize-none"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-brand-dark text-white font-semibold text-sm rounded-sm hover:bg-brand transition-colors"
                >
                  Enviar mensaje
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
