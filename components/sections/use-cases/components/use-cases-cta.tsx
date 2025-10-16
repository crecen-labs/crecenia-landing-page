"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
export function UseCasesCTA() {
  return (
    <section className="bg-brand-white pb-24 pt-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[32px] bg-brand-white border border-brand-light px-8 py-16 text-center shadow-sm shadow-brand-light sm:px-16 lg:gap-10 lg:px-24"
      >
        <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
          ¿Y si tu negocio fuera el siguiente en automatizarse con IA?
        </h2>
        <p className="font-inter max-w-2xl text-base text-brand-muted sm:text-lg">
          Conectamos tus herramientas, entrenamos asistentes inteligentes y lanzamos automatizaciones
          personalizadas para cada proceso clave de tu operación.
        </p>
        <Link
          href="/solicitar-demo"
          className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-brand-primary px-10 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/40 active:translate-y-0 active:scale-95"
        >
          Solicita tu demo
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </motion.div>
    </section>
  );
}