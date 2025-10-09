"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function UseCasesCTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6 }}
      className="relative z-10 flex justify-center py-24"
    >
      <div className="container mx-auto flex justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeInOut" }}
          className="w-full max-w-3xl"
        >
          <div className="flex flex-col items-center rounded-3xl bg-[color:var(--brand-primary)] p-10 shadow-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeInOut" }}
              className="mb-8 max-w-4xl text-center font-orbitron text-3xl leading-relaxed text-white"
            >
              ¿Y si tu negocio fuera el siguiente en automatizarse con IA?
            </motion.p>
            <Link
              href="/solicitar-demo"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-roboto-mono text-sm uppercase tracking-[0.3em] text-[color:var(--brand-primary)] shadow transition duration-300 hover:scale-105 hover:bg-brand-secondary hover:text-white"
            >
              <span>Solicita tu demo</span>
              <span aria-hidden className="text-lg tracking-normal">
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
