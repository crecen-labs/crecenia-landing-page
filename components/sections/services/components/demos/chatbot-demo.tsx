import { AnimatePresence, motion } from "framer-motion";
import { Bot } from "lucide-react";

import { chatbotMessages } from "@/data/services/chatbot-messages";

interface ChatbotDemoProps {
  isActive: boolean;
}

export function ChatbotDemo({ isActive }: ChatbotDemoProps) {
  return (
    <div className="flex h-full w-full flex-col rounded-xl bg-gradient-to-br from-purple-50 to-blue-50 p-4">
      <div className="mb-3 flex items-center gap-2 border-b border-purple-200 pb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-primary">
          <Bot className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">Asistente IA</p>
          <p className="flex items-center gap-1 text-[10px] text-green-600">
            <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
            En línea
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-hidden">
        <AnimatePresence>
          {isActive &&
            chatbotMessages.map((message, index) => (
              <motion.div
                key={`${message.type}-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.6, duration: 0.4 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-2 ${
                    message.type === "user"
                      ? "rounded-br-sm bg-brand-primary text-white"
                      : "rounded-bl-sm bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="text-xs">{message.text}</p>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
