import { motion } from "framer-motion";

export function ServicesHeader() {
  return (
    <div className="container mx-auto px-4 pb-12 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
         <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-secondary bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary"
      >
        Servicios
      </motion.span>
        <h2 className="mb-6 mt-5 font-orbitron text-4xl font-bold text-white md:text-6xl">
          Impulsa tu negocio con IA
        </h2>
        <div className="mx-auto mb-6 h-1 w-24 bg-white" />
        <p className="mx-auto max-w-2xl font-inter text-lg leading-relaxed text-white/80">
          Descubre cómo nuestros servicios de inteligencia artificial pueden transformar tu empresa, optimizar procesos y mejorar la experiencia de tus clientes.
        </p>
      </motion.div>
    </div>
  );
}
