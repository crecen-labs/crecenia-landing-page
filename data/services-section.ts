import {
  ArrowRight,
  Bot,
  CheckCircle,
  Lightbulb,
  MessageCircle,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export type ServiceDemoType = "chatbot" | "automation" | "marketing" | "consulting";

export type ServiceItem = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  action: string;
  number: string;
  demoType: ServiceDemoType;
};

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
] as const;

export const automationSteps = [
  { label: "Recibir solicitud", icon: MessageCircle },
  { label: "Procesar datos", icon: Zap },
  { label: "Generar respuesta", icon: CheckCircle },
  { label: "Enviar resultado", icon: ArrowRight },
] as const;

export const chatbotMessages = [
  { type: "user" as const, text: "Hola, ¿tienen disponibilidad?" },
  { type: "bot" as const, text: "¡Hola! Sí, tenemos disponibilidad. ¿En qué puedo ayudarte?" },
  { type: "user" as const, text: "Necesito información sobre sus servicios" },
  {
    type: "bot" as const,
    text: "Con gusto. Ofrecemos automatización, chatbots y marketing con IA. ¿Cuál te interesa?",
  },
] as const;

export const marketingMetrics = [
  { label: "Conversión", value: "45%", increase: "+12%" },
  { label: "Engagement", value: "78%", increase: "+23%" },
  { label: "ROI", value: "3.2x", increase: "+45%" },
] as const;

export const consultingPhases = [
  { title: "Análisis", duration: "Semana 1-2" },
  { title: "Estrategia", duration: "Semana 3-4" },
  { title: "Implementación", duration: "Semana 5-8" },
  { title: "Optimización", duration: "Continuo" },
] as const;
