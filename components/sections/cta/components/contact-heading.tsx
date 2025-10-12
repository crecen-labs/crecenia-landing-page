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
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-secondary bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-muted"
      >
        Contáctanos
      </motion.span>
      <h3 className="mt-6 font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
        ¿Hablamos?
      </h3>
      <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
      <p className="font-inter text-lg md:text-xl text-brand-secondary max-w-2xl mx-auto leading-relaxed mt-4">
        Cuéntanos tu proyecto o suscríbete para conocer nuestras novedades sobre
        automatización e inteligencia artificial.
      </p>
    </motion.div>
  );
}
