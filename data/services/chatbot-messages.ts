import type { ChatMessage } from "@/types/chatbot-demo/chatbot"

export const chatbotMessages: readonly ChatMessage[] = [
  { type: "user", text: "Hola, ¿tienen disponibilidad?" },
  {
    type: "bot",
    text: "¡Hola! Sí, tenemos disponibilidad. ¿En qué puedo ayudarte?",
  },
  { type: "user", text: "Necesito información sobre sus servicios" },
  {
    type: "bot",
    text: "Con gusto. Ofrecemos automatización, chatbots y marketing con IA. ¿Cuál te interesa?",
  },
] as const
