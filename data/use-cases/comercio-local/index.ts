import type { MotionProps } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { BarChart, Bot, Megaphone, ShoppingCart } from "lucide-react";

export type LocalHeroContent = {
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

export type LocalFeature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type LocalCaseStudy = {
  id: string;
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

export type LocalCTAContent = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export const localHero: LocalHeroContent = {
  eyebrow: "Casos de uso · Comercio Local",
  title: "Comercio Local Inteligente",
  description:
    "Digitaliza tu tienda, mejora tus ventas y fideliza clientes con IA. Automatizamos la gestión diaria para que puedas enfocarte en la experiencia de compra.",
  ctaLabel: "Solicitar demo",
  ctaHref: "/solicitar-demo",
  helperText: "Integraciones con TPV, e-commerce y marketing automation.",
  image: {
    src: "/images/use-cases/comercio.jpg",
    alt: "Mostrador de tienda local con soluciones digitales",
  },
};

export const localFeatures: readonly LocalFeature[] = [
  {
    icon: ShoppingCart,
    title: "Gestión automática de inventario",
    description:
      "Sincroniza stock entre tienda física y online, recibe alertas de reposición y predicciones de demanda por temporada.",
  },
  {
    icon: Bot,
    title: "Atención inmediata al cliente",
    description:
      "Responde en web, WhatsApp e Instagram con asistentes entrenados en tus productos, horarios y políticas.",
  },
  {
    icon: BarChart,
    title: "Análisis de ventas en tiempo real",
    description:
      "Paneles dinámicos que combinan datos de caja, e-commerce y campañas para tomar decisiones al vuelo.",
  },
  {
    icon: Megaphone,
    title: "Campañas personalizadas",
    description:
      "Segmenta por comportamiento, lanza promociones automatizadas y mide el retorno de cada acción.",
  },
] as const;

export const localCaseStudies: readonly LocalCaseStudy[] = [
  {
    id: "1",
    title: "Cómo una tienda local aumentó un 50 % su retención con IA",
    description:
      "Implementamos recorridos personalizados post-compra y recomendaciones inteligentes. Los clientes reciben mensajes oportunos según su historial y preferencias.",
    image: {
      src: "/images/use-cases/comercio-local/caso-tienda-local.jpg",
      alt: "Clientes felices en tienda local",
    },
    metrics: [
      { label: "50 %", description: "Aumento en retencion de clientes" },
      { label: "35 %", description: "Incremento en conversion tras la primera compra" },
    ],
  },
  {
    id: "2",
    title: "Marketplace artesanal que duplicó sus ventas omnicanal",
    description:
      "Unificamos inventario y automatizamos campañas segmentadas por categorías. Las vendedoras administran pedidos y reservas sin duplicar tareas.",
    image: {
      src: "/images/use-cases/comercio-local/caso-marketplace.jpg",
      alt: "Marketplace artesanal con productos digitales",
    },
    metrics: [
      { label: "2x", description: "Ventas omnicanal en tres meses" },
      { label: "-40 %", description: "Tiempo dedicado a tareas manuales de inventario" },
    ],
  },
] as const;

export const localCTAContent: LocalCTAContent = {
  title: "Haz que tu tienda piense en digital",
  description:
    "Conecta tus canales, automatiza la atención y toma decisiones con datos en tiempo real. Transformamos tu comercio con IA aplicada.",
  ctaLabel: "Solicitar demo",
  ctaHref: "/solicitar-demo",
};

export const localFadeUp: MotionProps = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.7, ease: "easeOut" },
};
