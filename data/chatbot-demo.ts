export type ChatMessage = {
  type: "user" | "bot";
  text: string;
};

export const chatbotMessages: readonly ChatMessage[] = [
  {
    type: "user",
    text: "¿Cuánto tardan en implementar un chatbot?",
  },
  {
    type: "bot",
    text: "Normalmente entre 1 y 2 semanas, dependiendo de la complejidad.",
  },
  {
    type: "user",
    text: "¿Necesito saber de tecnología para usarlo?",
  },
  {
    type: "bot",
    text: "No, nosotros configuramos todo. Tú solo usas el sistema.",
  },
  {
    type: "user",
    text: "¿Qué sectores pueden beneficiarse?",
  },
  {
    type: "bot",
    text: "Restauración, inmobiliarias, comercio local, turismo y más.",
  },
] as const;

export const CHAT_TYPING_INTERVAL_MS = 1500;
