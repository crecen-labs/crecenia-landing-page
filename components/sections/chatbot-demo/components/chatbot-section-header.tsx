import { motion } from "framer-motion";

export function ChatbotSectionHeader() {
  return (
    <div className="mb-12 text-center">
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-accent bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-muted"
      >
        Demo interactiva
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-5 font-orbitron text-4xl font-semibold text-brand-primary md:text-5xl"
      >
        Habla con nuestra IA
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0.5 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto mt-4 h-1 w-24 rounded-full bg-brand-primary"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mx-auto mt-4 max-w-2xl font-inter text-lg leading-relaxed text-brand-muted"
      >
        Descubre cómo Crecen IA puede automatizar tus procesos y mejorar la experiencia de tus clientes con
        asistentes conversacionales de última generación.
      </motion.p>
    </div>
  );
}
