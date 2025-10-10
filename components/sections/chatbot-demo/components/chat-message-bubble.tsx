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
      transition={{ duration: 0.5 }}
      className={`flex gap-3 ${isBotMessage ? "" : "flex-row-reverse"}`}
    >
      {isBotMessage ? <BotAvatar /> : <UserAvatar />}
      <div
        className={`max-w-[75%] px-4 py-2.5 rounded-2xl font-inter text-sm shadow-sm transition-all hover:shadow-md ${
          isBotMessage
            ? "bg-[#3d2bff] text-white rounded-tl-none"
            : "bg-white text-brand-primary border-2 border-brand-primary rounded-tr-none"
        }`}
      >
        {message.text}
      </div>
    </motion.div>
  );
}
