import { motion } from "framer-motion";

import { fadeInUp } from "@/components/animations/presets";
import { TypingDots } from "@/components/animations/micro/TypingDots";

import { BotAvatar } from "./bot-avatar";

export function TypingIndicator() {
  return (
    <motion.div
      {...fadeInUp({ distance: 20, duration: 0.4 })}
      exit={{ opacity: 0 }}
      className="flex items-end gap-3"
    >
      <BotAvatar />
      <div className="flex items-center gap-3 rounded-2xl rounded-bl-none border border-brand-accent/30 bg-brand-white px-4 py-3 text-sm text-brand-muted">
        <TypingDots />
      </div>
    </motion.div>
  );
}
