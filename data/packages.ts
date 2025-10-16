import type { PackagePlan } from "@/types/packages/package-plan";

export const packages: readonly PackagePlan[] = [
  {
    name: "Paquete Initial",
    description:
      "Ideal para pequeñas empresas que inician su transformación digital con IA.",
    monthlyPrice: "€299",
    yearlyPrice: "€2.000",
    upfrontPrice: "€1.500",
    note: "Soporte básico y actualizaciones regulares.",
    benefits: [
      "Chatbots para web y redes sociales.",
      "Automatización de respuestas frecuentes.",
      "Campañas básicas de marketing automatizado.",
      "Panel de control con métricas esenciales.",
    ],
    ctaLabel: "Comenzar prueba gratis",
    ctaHref: "/solicitar-demo",
  },
  {
    name: "Paquete Standard",
    description:
      "Nuestro plan más elegido para escalar atención y marketing sin complicaciones.",
    monthlyPrice: "€549",
    yearlyPrice: "€4.500",
    upfrontPrice: "€4.000",
    note: "Resultados visibles desde el primer mes.",
    benefits: [
      "Chatbots multicanal con experiencias personalizadas.",
      "Automatización end-to-end de reservas y seguimiento.",
      "Campañas inteligentes basadas en hábitos reales.",
      "Soporte proactivo y optimizaciones mensuales.",
    ],
    ctaLabel: "Demo (próximamente)",
    ctaDisabled: true,
    popular: true,
  },
  {
    name: "Paquete Premium",
    description:
      "La solución integral para operaciones de alto volumen con IA dedicada.",
    monthlyPrice: "€849",
    yearlyPrice: "€7.500",
    upfrontPrice: "€7.000",
    note: "Consultor senior y soporte 24/7 incluidos.",
    benefits: [
      "Experiencias conversacionales diseñadas a medida.",
      "Automatizaciones avanzadas para procesos críticos.",
      "Panel ejecutivo con insights y proyecciones.",
      "Equipo dedicado para evolución continua.",
    ],
    ctaLabel: "Diseñar plan a medida",
    ctaHref: "/#contacto",
  },
];
