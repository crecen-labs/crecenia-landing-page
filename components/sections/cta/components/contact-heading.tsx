import { motion } from "framer-motion";

export function ContactHeading() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-4xl text-center"
    >
      <h3 className="mt-6 font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
        ¿Hablamos?
      </h3>
      <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
      <p className="font-inter text-lg text-brand-secondary max-w-2xl mx-auto leading-relaxed mt-4">
        Cuéntanos tu proyecto o suscríbete para conocer nuestras novedades sobre
        automatización e inteligencia artificial.
      </p>
    </motion.div>
  );
}
