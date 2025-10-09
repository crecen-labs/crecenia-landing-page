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
      <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
        ¿Quiénes somos?
      </h2>
      <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
      <p className="font-inter text-lg text-brand-secondary max-w-2xl mx-auto leading-relaxed">
        Conoce la historia, misión y valores que nos inspiran a fusionar
        talento humano con inteligencia artificial para crear experiencias
        memorables.
      </p>
    </motion.div>
  );
}
