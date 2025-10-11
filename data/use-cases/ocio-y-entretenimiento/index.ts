import type { MotionProps } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { BarChart, CalendarClock, Drama, UsersRound } from "lucide-react";

export type LeisureHeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  helperText: string;
  image: {
    src: string;
    alt: string;
  };
};

export type LeisureFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
};

export type LeisureCaseStudy = {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
};

export type LeisureCTAContent = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export const leisureHero: LeisureHeroContent = {
  eyebrow: "Casos de uso · Ocio y Entretenimiento",
  title: "Ocio y Entretenimiento Inteligente",
  description:
    "Llena tus eventos, gestiona reservas y conecta con tu público con IA. Orquestamos campañas, atención y analítica para que cada show sea un éxito.",
  ctaLabel: "Solicitar demo",
  ctaHref: "/solicitar-demo",
  helperText: "Integraciones con ticketing, CRM, redes y herramientas de streaming.",
  image: {
    src: "/images/use-cases/ocio.jpg",
    alt: "Público disfrutando de un concierto lleno",
  },
};

export const leisureFeatures: readonly LeisureFeature[] = [
  {
    icon: Drama,
    title: "Promoción automática de eventos",
    description:
      "Calendarios, anuncios y contenidos programados según disponibilidad, aforos y comportamiento de compra.",
    image: {
      src: "/images/use-cases/ocio.jpg",
      alt: "Cartelería digital de eventos con IA",
    },
  },
  {
    icon: UsersRound,
    title: "Segmentación de asistentes por intereses",
    description:
      "Clusters dinámicos que recomiendan experiencias basadas en gustos, historial y frecuencia de asistencia.",
    image: {
      src: "/images/use-cases/comercio.jpg",
      alt: "Segmentación de público en dashboard",
    },
  },
  {
    icon: CalendarClock,
    title: "Gestión inteligente de reservas",
    description:
      "Bots que confirman entradas, gestionan listas de espera y actualizan aforos en tiempo real.",
    image: {
      src: "/images/use-cases/inmobiliaria.jpg",
      alt: "Panel de reservas con confirmaciones automáticas",
    },
  },
  {
    icon: BarChart,
    title: "Análisis de asistencia y ventas",
    description:
      "KPIs en un solo panel: conversión por canal, upselling en recinto y feedback de asistentes al finalizar.",
    image: {
      src: "/images/use-cases/hosteleria.jpg",
      alt: "Analítica de eventos con gráficas en directo",
    },
  },
] as const;

export const leisureCaseStudies: readonly LeisureCaseStudy[] = [
  {
    title: "Festival urbano con sold out en 48 horas",
    description:
      "Sincronizamos campañas multicanal y asistentes virtuales para resolver dudas. El equipo solo supervisó la operación.",
    image: {
      src: "/images/use-cases/ocio.jpg",
      alt: "Festival urbano nocturno lleno de asistentes",
    },
  },
  {
    title: "Sala de conciertos que duplicó su abono mensual",
    description:
      "Segmentamos la base de fans por frecuencia y gustos, enviando invitaciones y upgrades personalizados.",
    image: {
      src: "/images/use-cases/comercio.jpg",
      alt: "Sala de conciertos con suscriptores satisfechos",
    },
  },
  {
    title: "Productora de streaming con lanzamientos sin fricción",
    description:
      "Gestionamos reservas y recordatorios de estrenos, coordinando salas físicas y visionados online al mismo tiempo.",
    image: {
      src: "/images/use-cases/inmobiliaria.jpg",
      alt: "Equipo de producción audiovisual en sala de control",
    },
  },
] as const;

export const leisureCTAContent: LeisureCTAContent = {
  title: "Haz que cada evento esté lleno",
  description: "Automatiza la promoción y la atención con Crecen IA.",
  ctaLabel: "Solicitar demo",
  ctaHref: "/solicitar-demo",
};

export const leisureFadeUp: MotionProps = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.7, ease: "easeOut" },
};
