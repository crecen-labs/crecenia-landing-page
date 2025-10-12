import { motion } from "framer-motion";

export function AboutHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-secondary bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-muted"
      >
        Sobre Nosotros
      </motion.span>
      <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6 mt-5">
        ¿Quiénes somos?
      </h2>
      <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
      <p className="font-inter text-lg md:text-xl text-brand-secondary max-w-2xl mx-auto leading-relaxed">
        Conoce la historia, misión y valores que nos inspiran a fusionar
        talento humano con inteligencia artificial para crear experiencias
        memorables.
      </p>
    </motion.div>
  );
}
