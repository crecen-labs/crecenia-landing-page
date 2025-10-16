"use client";

import { useChatbotSimulation } from "@/hooks/useChatbotSimulation";

import { ChatbotSectionHeader } from "@/components/sections/chatbot-demo/components/chatbot-section-header";
import { ChatWindow } from "@/components/sections/chatbot-demo/components/chat-window";

export function ChatbotDemo() {
  const { messages, isTyping, sendMessage, quickReplies } = useChatbotSimulation();

  return (
    <section id="chatbot-demo" className="bg-white py-24">
      <div className="container mx-auto px-4">
        <ChatbotSectionHeader />
        <ChatWindow
          messages={messages}
          isTyping={isTyping}
          onSendMessage={sendMessage}
          quickReplies={quickReplies}
        />
      </div>
    </section>
  );
}
