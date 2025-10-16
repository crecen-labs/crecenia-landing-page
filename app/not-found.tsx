"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  useEffect(() => {
    document.body.dataset.hideFloatingActions = "true";
    return () => {
      delete document.body.dataset.hideFloatingActions;
    };
  }, []);

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-light via-white to-brand-primary px-6 py-24 sm:px-10">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(61,43,255,0.16)_0%,rgba(255,255,255,0)_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(141,154,255,0.18),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(61,43,255,0.14),_transparent_55%)]" />
        <div className="absolute -top-16 right-12 h-64 w-64 rounded-full bg-brand-secondary/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-brand-primary/25 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="font-roboto-mono text-sm uppercase tracking-[0.45em] text-brand-secondary">
          Error 404
        </span>

        <h1 className="mt-8 font-orbitron text-5xl font-bold text-foreground sm:text-6xl lg:text-7xl">
          No encontramos la página que buscas
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Puede que el enlace haya cambiado, haya expirado o que nunca haya existido.
          Regresa al inicio o explora nuestros servicios para continuar.
        </p>

        <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 rounded-xl border border-brand-primary bg-brand-primary px-8 py-4 font-inter text-base font-semibold text-white shadow-sm shadow-brand-primary transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver al inicio
          </Link>

          <Link
            href="/solicitar-demo"
            className="inline-flex items-center justify-center gap-3 rounded-xl border border-brand-primary bg-brand-white px-8 py-4 font-inter text-base font-semibold text-brand-primary transition-colors duration-200 hover:border-brand-secondary hover:bg-brand-secondary hover:text-brand-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
          >
            <Compass className="h-5 w-5" />
            Explorar soluciones
          </Link>
        </div>
      </div>
    </main>
  );
}
