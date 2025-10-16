import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { ChatMessage } from "@/types/chatbot-demo/chatbot";

interface UseChatbotSimulationOptions {
  initialMessages?: readonly ChatMessage[];
  typingDelay?: number;
}

const DEFAULT_TYPING_DELAY = 1000;

const DEFAULT_INITIAL_MESSAGES: readonly ChatMessage[] = [
  {
    type: "bot",
    text: "Hola, soy el asistente de Crecen IA. \u00BFEn qu\u00E9 puedo ayudarte hoy?",
  },
] as const;

export function getBotResponse(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("servicio") || normalized.includes("ofrece")) {
    return "Ofrecemos chatbots, automatizaci\u00F3n de procesos y marketing inteligente con IA.";
  }

  if (normalized.includes("demo")) {
    return "Puedes solicitar una demo gratuita desde nuestro formulario de contacto o agendar una llamada.";
  }

  if (normalized.includes("sector") || normalized.includes("trabajan")) {
    return "Trabajamos con hosteler\u00EDa, construcci\u00F3n, comercio local, turismo y ocio, entre otros sectores.";
  }

  if (normalized.includes("implement")) {
    return "Analizamos tus procesos, dise\u00F1amos los flujos conversacionales y conectamos la IA con tus herramientas.";
  }

  return "Podemos adaptar soluciones de IA a tu negocio. Cu\u00E9ntame m\u00E1s sobre lo que necesitas y te orientamos.";
}

export function useChatbotSimulation({
  initialMessages = DEFAULT_INITIAL_MESSAGES,
  typingDelay = DEFAULT_TYPING_DELAY,
}: UseChatbotSimulationOptions = {}) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [...initialMessages]);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setMessages([...initialMessages]);
    setIsTyping(false);

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [initialMessages]);

  const sendMessage = useCallback(
    (rawMessage: string) => {
      const trimmed = rawMessage.trim();

      if (!trimmed || isTyping) {
        return;
      }

      setMessages((prev) => [...prev, { type: "user", text: trimmed }]);
      setIsTyping(true);

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      typingTimeoutRef.current = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { type: "bot", text: getBotResponse(trimmed) },
        ]);
        setIsTyping(false);
      }, typingDelay);
    },
    [isTyping, typingDelay],
  );

  return {
    messages,
    isTyping,
    isFinished: false,
    sendMessage,
    resetConversation: useCallback(() => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      setMessages([...initialMessages]);
      setIsTyping(false);
    }, [initialMessages]),
    quickReplies: useMemo(
      () => [
        "\u00BFQu\u00E9 servicios ofrece Crecen IA?",
        "\u00BFPuedo pedir una demo gratuita?",
        "\u00BFEn qu\u00E9 sectores trabajan?",
        "\u00BFC\u00F3mo implementan la IA?",
      ],
      [],
    ),
  };
}
