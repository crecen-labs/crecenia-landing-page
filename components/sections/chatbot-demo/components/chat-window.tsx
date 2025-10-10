import { motion } from "framer-motion";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";
import { Card } from "@/components/ui/card";

import { ChatHeader } from "./chat-header";
import { ChatInput } from "./chat-input";
import { ChatMessages } from "./chat-messages";

interface ChatWindowProps {
  messages: readonly ChatMessage[];
  visibleMessages: number;
  isTyping: boolean;
  isFinished: boolean;
}

export function ChatWindow({
  messages,
  visibleMessages,
  isTyping,
  isFinished,
}: ChatWindowProps) {
  const renderedMessages = messages.slice(0, visibleMessages);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex justify-center">
        <div className="w-full max-w-3xl px-2 md:px-0">
          <Card className="bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl border border-brand-primary/20 overflow-hidden">
            <ChatHeader />
            <ChatMessages
              messages={renderedMessages}
              isTyping={isTyping}
              isFinished={isFinished}
            />
            <ChatInput />
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
