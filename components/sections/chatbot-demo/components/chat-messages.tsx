import { AnimatePresence } from "framer-motion";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

import { ChatMessageBubble } from "./chat-message-bubble";
import { CompletionNotice } from "./completion-notice";
import { TypingIndicator } from "./typing-indicator";

interface ChatMessagesProps {
  messages: readonly ChatMessage[];
  isTyping: boolean;
  isFinished: boolean;
}

export function ChatMessages({
  messages,
  isTyping,
  isFinished,
}: ChatMessagesProps) {
  return (
    <div className="p-6 space-y-3 min-h-[450px] max-h-[500px] overflow-y-auto">
      <AnimatePresence initial={false}>
        {messages.map((message, index) => (
          <ChatMessageBubble key={`${message.type}-${index}`} message={message} />
        ))}

        {isTyping && <TypingIndicator />}
      </AnimatePresence>

      {isFinished && <CompletionNotice />}
    </div>
  );
}
