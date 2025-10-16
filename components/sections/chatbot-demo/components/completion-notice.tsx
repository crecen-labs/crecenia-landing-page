import { motion } from "framer-motion";

export function CompletionNotice() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="text-center py-4 px-2"
    >
      <p className="font-inter text-sm text-brand-primary/70 font-medium">
        Demo de chatbot — próximamente disponible en WhatsApp, Instagram y tu
        web
      </p>
    </motion.div>
  );
}
