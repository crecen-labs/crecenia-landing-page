import type { MotionProps } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Building,
  FileSignature,
  LineChart,
  UserSearch,
} from "lucide-react";

export type RealEstateHeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  helperText: string;
  cta: {
    label: string;
    href: string;
  };
  image: {
    src: string;
    alt: string;
    annotation: string;
  };
};

export type RealEstateBenefitsCopy = {
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
};

export type RealEstateFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type RealEstateCaseCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

export type RealEstateJourneyCopy = {
  title: string;
  description: string;
  stages: {
    title: string;
    description: string;
  }[];
  outcomes: {
    label: string;
    description: string;
  }[];
};

export type RealEstateCaseStudy = {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  metrics: {
    label: string;
    description: string;
  }[];
};

export type RealEstateFinalCtaContent = {
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
};

export const realEstateHero: RealEstateHeroContent = {
  eyebrow: "Casos de uso · Inmobiliaria y Construcción",
  title: "Inmobiliaria y Construcción Inteligente",
  description:
    "Optimiza la captación de leads, automatiza contratos y analiza precios con IA. Nuestras soluciones conectan datos, equipos y clientes con precisión arquitectónica.",
  helperText: "Integración con tus sistemas · Despliegue en semanas",
  cta: {
    label: "Solicitar demo",
    href: "/solicitar-demo",
  },
  image: {
    src: "/images/use-cases/inmobiliaria.jpg",
    alt: "Render arquitectónico de edificio contemporáneo",
    annotation: "Proptech · BIM · Gestión integral",
  },
};

export const realEstateBenefitsCopy: RealEstateBenefitsCopy = {
  eyebrow: "Beneficios clave",
  title: "Automatiza cada fase del proceso inmobiliario",
  description:
    "Conectamos CRM, portales inmobiliarios y herramientas internas para que marketing, ventas, operaciones y legal trabajen con la misma información en tiempo real.",
  detail:
    "Configuramos workflows con aprobaciones, trazabilidad documentada y métricas accionables. Sin excels dispersos, retrasos en contratos ni clientes sin seguimiento.",
};

export const realEstateFeatures: readonly RealEstateFeature[] = [
  {
    icon: Building,
    title: "Gestión documental automatizada",
    description:
      "Centraliza planos, licencias y actas con etiquetas inteligentes y flujos de aprobación automáticos.",
  },
  {
    icon: UserSearch,
    title: "Filtrado inteligente de leads",
    description:
      "Prioriza oportunidades según madurez comercial, presupuesto y probabilidad de cierre, sin hojas de cálculo manuales.",
  },
  {
    icon: LineChart,
    title: "Análisis predictivo de precios",
    description:
      "Modelos de IA anticipan variaciones de demanda por zona, segmento y tipología para ajustar tu estrategia comercial.",
  },
  {
    icon: FileSignature,
    title: "Contratos digitales instantáneos",
    description:
      "Genera contratos personalizados, gestiona firmas y registra hitos legales desde un único panel.",
  },
] as const;

export const realEstateCaseCopy: RealEstateCaseCopy = {
  eyebrow: "Casos reales",
  title: "Resultados medibles en desarrollos inmobiliarios",
  description:
    "Alineamos equipos comerciales, técnicos y legales con copilotos de IA que documentan cada avance y aceleran decisiones críticas.",
};

export const realEstateJourney: RealEstateJourneyCopy = {
  title: "Del primer lead a la entrega de llaves",
  description:
    "Orquestamos la relación con compradores, socios y obra desde un sistema hub inteligente, evitando fugas de información en cada fase.",
  stages: [
    {
      title: "Captación precisa",
      description:
        "Sincronizamos portales, CRM y redes para calificar leads al momento e iniciar seguimientos automáticos.",
    },
    {
      title: "Documentación sin fricción",
      description:
        "Generamos y versionamos contratos, anexos y licencias con controles y aprobaciones automáticas.",
    },
    {
      title: "Obra trazable",
      description:
        "Conectamos compras, certificaciones y reportes de obra para anticipar desviaciones de costo o plazos.",
    },
  ],
  outcomes: [
    {
      label: "+30%",
      description: "Visitas que terminan en propuesta gracias a workflows de nurturing.",
    },
    {
      label: "48 h",
      description: "Promedio en revisar contratos y anexos con IA asistiendo al equipo legal.",
    },
    {
      label: "1 panel",
      description: "Toda la obra y las ventas visibles para direcci??n en tiempo real.",
    },
  ],
};

export const realEstateCaseStudies: readonly RealEstateCaseStudy[] = [
  {
    title: "Cómo una promotora redujo un 40 % su tiempo de gestión",
    description:
      "Automatizamos el ciclo de preventa a firma integrando CRM, marketing automation y firma electrónica. Los asesores ahora dedican su tiempo a cerrar acuerdos mientras la IA coordina documentación y recordatorios.",
    image: {
      src: "/images/use-cases/inmobiliaria-y-construccion/caso-inmobiliaria.jpg",
      alt: "Axonometría de un complejo residencial moderno",
    },
    metrics: [
      { label: "40 %", description: "Menos horas en tareas administrativas" },
      { label: "2x", description: "Contratos firmados por asesor cada mes" },
    ],
  },
  {
    title: "Constructora que aceleró licitaciones y compras críticas",
    description:
      "Digitalizamos la lectura de pliegos, analizamos partidas y conectamos el ERP con proveedores para que la aprobación de compras y certificaciones sea automática y trazable.",
    image: {
      src: "/images/use-cases/inmobiliaria-y-construccion/caso-constructora.jpg",
      alt: "Equipo de obra revisando planos digitales en la construcción",
    },
    metrics: [
      { label: "65 %", description: "Reducción del tiempo de compilación" },
      { label: "24 h", description: "Respuesta media a incidencias en obra" },
    ],
  },
] as const;

export const realEstateFinalCta: RealEstateFinalCtaContent = {
  title: "Construye el futuro de tu negocio con Crecen IA",
  description:
    "Automatiza tareas, analiza mercados y aumenta tus ventas. Diseñamos arquitecturas inteligentes que conectan a tus equipos con los datos que necesitan.",
  cta: {
    label: "Solicitar demo",
    href: "/solicitar-demo",
  },
};

export const realEstateFadeUp: MotionProps = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.7, ease: "easeOut" },
};
