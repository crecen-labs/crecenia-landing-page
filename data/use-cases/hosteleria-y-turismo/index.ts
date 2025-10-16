import {
  Bot,
  ClipboardCheck,
  LineChart,
  MessagesSquare,
} from "lucide-react"

export type HospitalitySolution = {
  icon: typeof Bot
  title: string
  description: string
}

export type HospitalityHighlight = {
  metric: string
  label: string
  detail: string
}

export const hospitalitySolutions: readonly HospitalitySolution[] = [
  {
    icon: Bot,
    title: "Chatbots 24/7",
    description:
      "Reservas y respuestas inmediatas en WhatsApp, Instagram y web sin tiempos de espera.",
  },
  {
    icon: MessagesSquare,
    title: "Análisis de reseñas",
    description:
      "Procesamos opiniones y encuestas para detectar oportunidades de mejora y reputación.",
  },
  {
    icon: ClipboardCheck,
    title: "Inventario inteligente",
    description:
      "Alertas de stock y predicción de demanda en cocina, housekeeping y amenities.",
  },
  {
    icon: LineChart,
    title: "Campañas por temporada",
    description:
      "Segmentación por perfil de viajero y ocupación esperada para llenar habitaciones.",
  },
] as const

export const hospitalityHighlights: readonly HospitalityHighlight[] = [
  {
    metric: "+40%",
    label: "reservas confirmadas",
    detail: "gracias a respuestas inmediatas y seguimiento automatizado.",
  },
  {
    metric: "15 h",
    label: "menos de gestión manual",
    detail: "liberamos tiempo para recepción y marketing cada semana.",
  },
] as const

export const hospitalityFadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.7, ease: "easeOut" },
} as const
