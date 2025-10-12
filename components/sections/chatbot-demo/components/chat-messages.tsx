import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

import { ChatMessageBubble } from "./chat-message-bubble";
import { TypingIndicator } from "./typing-indicator";

interface ChatMessagesProps {
  messages: readonly ChatMessage[];
  isTyping: boolean;
}

export function ChatMessages({ messages, isTyping }: ChatMessagesProps) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  return (
    <div className="max-h-[60vh] min-h-[320px] space-y-4 overflow-y-auto px-6 py-6 font-inter">
      <AnimatePresence initial={false}>
        {messages.map((message, index) => (
          <ChatMessageBubble
            key={`${message.type}-${index}-${message.text}`}
            message={message}
          />
        ))}
        {isTyping && <TypingIndicator key="typing" />}
      </AnimatePresence>
      <div ref={endRef} />
    </div>
  );
}
