import { useCallback, useState } from "react";
import { motion } from "framer-motion";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

import { ChatHeader } from "./chat-header";
import { ChatInput } from "./chat-input";
import { ChatMessages } from "./chat-messages";

interface ChatWindowProps {
  messages: readonly ChatMessage[];
  isTyping: boolean;
  onSendMessage: (message: string) => void;
  quickReplies: readonly string[];
}

export function ChatWindow({
  messages,
  isTyping,
  onSendMessage,
  quickReplies,
}: ChatWindowProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSend = useCallback(
    (message?: string) => {
      const content = (message ?? inputValue).trim();

      if (!content || isTyping) {
        return;
      }

      onSendMessage(content);
      setInputValue("");
    },
    [inputValue, isTyping, onSendMessage],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mx-auto max-w-6xl"
    >
      <div className="flex justify-center">
        <div className="w-full max-w-3xl px-2 md:px-0">
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-brand-accent/30 bg-brand-light/80 shadow-xl backdrop-blur">
            <ChatHeader />
            <div className="flex flex-col">
              <ChatMessages messages={messages} isTyping={isTyping} />
              {quickReplies.length > 0 && (
                <div className="border-t border-brand-accent/20 bg-brand-white/80 px-6 py-4">
                  <div className="flex flex-wrap gap-3">
                    {quickReplies.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => handleSend(question)}
                        className="rounded-full border border-brand-accent/30 bg-brand-white px-4 py-2 text-sm font-inter text-brand-primary transition-colors hover:bg-brand-accent/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/40 disabled:cursor-not-allowed disabled:opacity-70"
                        disabled={isTyping}
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <ChatInput
              value={inputValue}
              isTyping={isTyping}
              onChange={setInputValue}
              onSubmit={() => handleSend()}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
