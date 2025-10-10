import { ArrowRight, MessageCircle, Zap, CheckCircle } from "lucide-react"

export const automationSteps = [
  { label: "Recibir solicitud", icon: MessageCircle },
  { label: "Procesar datos", icon: Zap },
  { label: "Generar respuesta", icon: CheckCircle },
  { label: "Enviar resultado", icon: ArrowRight },
] as const
