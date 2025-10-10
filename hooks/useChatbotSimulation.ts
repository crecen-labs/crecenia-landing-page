import { useEffect, useState } from "react";

import { CHAT_TYPING_INTERVAL_MS } from "@/data/chatbot-demo";
import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

interface UseChatbotSimulationOptions {
  messages: readonly ChatMessage[];
  interval?: number;
}

export function useChatbotSimulation({
  messages,
  interval = CHAT_TYPING_INTERVAL_MS,
}: UseChatbotSimulationOptions) {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setVisibleMessages(0);
    setIsTyping(false);
  }, [messages, interval]);

  useEffect(() => {
    const hasMoreMessages = visibleMessages < messages.length;

    if (!hasMoreMessages) {
      setIsTyping(false);
      return;
    }

    setIsTyping(true);

    const typingTimer = setTimeout(() => {
      setIsTyping(false);
      setVisibleMessages((prev) => prev + 1);
    }, interval);

    return () => clearTimeout(typingTimer);
  }, [visibleMessages, messages, interval]);

  return {
    visibleMessages,
    isTyping,
    isFinished: visibleMessages >= messages.length,
  };
}
