import { motion } from "framer-motion";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

import { BotAvatar } from "./bot-avatar";
import { UserAvatar } from "./user-avatar";

interface ChatMessageBubbleProps {
  message: ChatMessage;
}

export function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const isBotMessage = message.type === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`flex items-end gap-3 ${isBotMessage ? "" : "flex-row-reverse"}`}
    >
      {isBotMessage ? <BotAvatar /> : <UserAvatar />}
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg ${
          isBotMessage
            ? "rounded-bl-none border border-brand-accent/30 bg-brand-white text-brand-muted"
            : "rounded-br-none bg-brand-primary text-brand-white"
        }`}
      >
        {message.text}
      </div>
    </motion.div>
  );
}
