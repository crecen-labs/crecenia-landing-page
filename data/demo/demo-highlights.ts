import { BrainCircuit, ClipboardCheck, LineChart, Bot } from "lucide-react";
import type { Highlight } from "@/types/demo/highlight";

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