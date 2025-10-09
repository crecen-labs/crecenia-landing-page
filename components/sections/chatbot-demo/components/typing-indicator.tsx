import { motion } from "framer-motion";

import { BotAvatar } from "./bot-avatar";

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex gap-3"
    >
      <BotAvatar />
      <div className="bg-[#3d2bff]/10 px-4 py-2.5 rounded-2xl rounded-tl-none">
        <div className="flex gap-1">
          <motion.span
            className="w-2 h-2 bg-[#3d2bff] rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{
              duration: 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0,
            }}
          />
          <motion.span
            className="w-2 h-2 bg-[#3d2bff] rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{
              duration: 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.2,
            }}
          />
          <motion.span
            className="w-2 h-2 bg-[#3d2bff] rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{
              duration: 0.6,
              repeat: Number.POSITIVE_INFINITY,
              delay: 0.4,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
