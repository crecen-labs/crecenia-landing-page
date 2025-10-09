import { motion } from "framer-motion";

export function ChatbotSectionHeader() {
  return (
    <div className="text-center mb-12">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4"
      >
        Demostración Interactiva
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0.5 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="w-24 h-1 bg-brand-primary mx-auto mb-4"
      />
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-inter text-lg text-brand-primary/70 leading-relaxed max-w-3xl mx-auto"
      >
        Así funcionará tu asistente inteligente automatizando conversaciones en
        tiempo real
      </motion.p>
    </div>
  );
}
