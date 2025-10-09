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
        <h2 className="mb-6 font-orbitron text-4xl font-bold text-white md:text-6xl">
          Nuestros Servicios
        </h2>
        <div className="mx-auto mb-6 h-1 w-24 bg-white" />
        <p className="mx-auto max-w-2xl font-inter text-lg leading-relaxed text-white/80">
          Soluciones de IA personalizadas para impulsar tu negocio
        </p>
      </motion.div>
    </div>
  );
}
