import { Bot, Lightbulb, TrendingUp, Zap } from "lucide-react"

import type { ServiceItem } from "@/types/services/services-item"

export const services: readonly ServiceItem[] = [
  {
    icon: Bot,
    title: "Chatbots y Agentes IA",
    description:
      "Asistentes inteligentes que atienden a tus clientes 24/7 en WhatsApp, Instagram, web y más.",
    action: "Ver demo",
    number: "01",
    demoType: "chatbot",
  },
  {
    icon: Zap,
    title: "Automatización de Procesos",
    description:
      "Elimina tareas repetitivas y libera tiempo para lo que realmente importa en tu negocio.",
    action: "Ver demo",
    number: "02",
    demoType: "automation",
  },
  {
    icon: TrendingUp,
    title: "Marketing Inteligente con IA",
    description:
      "Campañas personalizadas, análisis predictivo y optimización automática de tus estrategias.",
    action: "Ver demo",
    number: "03",
    demoType: "marketing",
  },
  {
    icon: Lightbulb,
    title: "Consultoría Estratégica",
    description:
      "Te ayudamos a identificar oportunidades de IA y diseñar la hoja de ruta perfecta.",
    action: "Ver demo",
    number: "04",
    demoType: "consulting",
  },
] as const
