import {
  BrainCircuit,
  ClipboardCheck,
  LineChart,
  Bot,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";

export type Highlight = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

export const demoHighlights: readonly Highlight[] = [
  {
    icon: ClipboardCheck,
    title: "Mini auditoría de procesos",
    description:
      "Identificamos en minutos dónde la IA puede ahorrarte más tiempo y recursos.",
  },
  {
    icon: Bot,
    title: "Chatbot de prueba",
    description:
      "Interactúa con un asistente diseñado para tu negocio y comprueba su potencial.",
  },
  {
    icon: BrainCircuit,
    title: "Automatización guiada",
    description:
      "Te mostramos un flujo automatizado adaptado a tu operación diaria.",
  },
  {
    icon: LineChart,
    title: "Informe de recomendaciones",
    description:
      "Recibe un plan sencillo con los próximos pasos para escalar con IA.",
  },
] as const;

export const demoScenarioPoints = [
  "Escucha automática de tus canales digitales.",
  "Respuestas personalizadas con el tono de tu marca.",
  "Reporte de oportunidades listo para presentar al equipo.",
] as const;

export const demoSteps = [
  {
    title: "Solicitas tu demo",
    description:
      "Déjanos tus datos y un objetivo. En menos de 24 horas coordinamos contigo.",
  },
  {
    title: "Analizamos tu caso",
    description:
      "Revisamos tus procesos actuales y preparamos ejemplos reales para tu sector.",
  },
  {
    title: "Te mostramos resultados",
    description:
      "Nos reunimos, probamos la demo y te entregamos un roadmap accionable.",
  },
] as const;

export const industryOptions = [
  "Marketing y agencias",
  "Comercio electrónico",
  "Hospitalidad y turismo",
  "Inmobiliario",
  "Educación",
  "Otro",
] as const;
