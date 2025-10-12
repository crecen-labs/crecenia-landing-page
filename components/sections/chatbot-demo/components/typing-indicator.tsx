import { motion } from "framer-motion";

import { BotAvatar } from "./bot-avatar";

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex items-end gap-3"
    >
      <BotAvatar />
      <div className="flex items-center gap-3 rounded-2xl rounded-bl-none border border-brand-accent/30 bg-brand-white px-4 py-3 text-sm text-brand-muted">
        <span className="font-roboto-mono text-xs uppercase tracking-[0.25em] text-brand-accent">
          Escribiendo\u2026
        </span>
        <div className="flex gap-1">
          {[0, 0.2, 0.4].map((delay) => (
            <motion.span
              key={delay}
              className="h-2 w-2 rounded-full bg-brand-accent"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 0.6,
                repeat: Number.POSITIVE_INFINITY,
                delay,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
