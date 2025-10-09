"use client";

import { motion } from "framer-motion";

export function DemoTestimonial() {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mt-20 rounded-[2.5rem] border border-brand-primary/10 bg-gradient-to-br from-brand-primary/10 via-white to-brand-secondary/10 px-10 py-12 text-center shadow-[0_28px_60px_rgba(61,43,255,0.1)]"
    >
      <p className="font-orbitron text-2xl font-semibold text-brand-primary md:text-3xl">
        "Más de 30 empresas ya probaron nuestra demo y automatizaron su primer proceso con IA."
      </p>
      <footer className="mt-4 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
        Casos reales - Sectores retail, servicios y B2B
      </footer>
    </motion.blockquote>
  );
}
