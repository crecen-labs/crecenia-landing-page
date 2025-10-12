"use client";

import { motion } from "framer-motion";

export function TestimonialsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-16 text-center"
    >
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-secondary bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-muted"
      >
        Testimonios
      </motion.span>
      <h2 className="mb-6 font-orbitron text-4xl font-bold text-white md:text-6xl mt-5">
        Lo que dicen nuestros clientes
      </h2>
      <div className="mx-auto mb-6 h-1 w-24 bg-white" />
      <p className="font-inter text-lg md:text-xl leading-relaxed text-white/80 mx-auto max-w-2xl">
        Descubre cómo CrecenIA ha transformado negocios con soluciones de IA personalizadas que impulsan la eficiencia y mejoran la experiencia del cliente.
      </p>
    </motion.div>
  );
}
