import { motion } from "framer-motion";

export function PackagesHeader() {
  return (
    <div className="mb-16 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-orbitron text-4xl font-bold text-brand-light md:text-5xl"
      >
        Elige el paquete perfecto para ti
      </motion.h2>
      <div className="mx-auto mb-6 mt-4 h-1 w-48 bg-white" />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mx-auto max-w-2xl font-inter text-lg text-brand-light md:text-xl"
      >
        Tarifas simples, sin sorpresas. Elige tu plan y comienza a transformar tu
        negocio hoy.
      </motion.p>
    </div>
  );
}
