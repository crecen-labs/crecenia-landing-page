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
      <h2 className="mb-6 font-orbitron text-4xl font-bold text-white md:text-6xl">
        Lo Que Dicen Nuestros Clientes
      </h2>
      <div className="mx-auto mb-6 h-1 w-24 bg-white" />
      <p className="font-inter text-lg leading-relaxed text-white/80">
        Historias de éxito reales
      </p>
    </motion.div>
  );
}
