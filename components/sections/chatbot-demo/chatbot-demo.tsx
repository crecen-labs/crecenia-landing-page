"use client";

import { chatbotMessages } from "@/data/chatbot-demo";
import { useChatbotSimulation } from "@/hooks/useChatbotSimulation";

import { ChatbotSectionHeader } from "@/components/sections/chatbot-demo/components/chatbot-section-header";
import { ChatWindow } from "@/components/sections/chatbot-demo/components/chat-window";

export function ChatbotDemo() {
  const { visibleMessages, isTyping, isFinished } = useChatbotSimulation({
    messages: chatbotMessages,
  });

  return (
    <section id="chatbot-demo" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <ChatbotSectionHeader />
        <ChatWindow
          messages={chatbotMessages}
          visibleMessages={visibleMessages}
          isTyping={isTyping}
          isFinished={isFinished}
        />
      </div>
    </section>
  );
}
