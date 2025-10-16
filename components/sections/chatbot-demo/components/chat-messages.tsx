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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const previousMessageCountRef = useRef(messages.length);

  useEffect(() => {
    const previousCount = previousMessageCountRef.current;
    if (messages.length > previousCount) {
      containerRef.current?.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }

    previousMessageCountRef.current = messages.length;
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="max-h-[60vh] min-h-[320px] space-y-4 overflow-y-auto px-6 py-6 font-inter"
    >
      <AnimatePresence initial={false}>
        {messages.map((message, index) => (
          <ChatMessageBubble
            key={`${message.type}-${index}-${message.text}`}
            message={message}
          />
        ))}
        {isTyping && <TypingIndicator key="typing" />}
      </AnimatePresence>
    </div>
  );
}
