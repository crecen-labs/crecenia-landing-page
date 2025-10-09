import { Lightbulb, Shield, Sparkles, Target } from "lucide-react";

export const values = [
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Exploramos nuevas formas de aplicar la IA en cada proyecto.",
  },
  {
    icon: Shield,
    title: "Confianza",
    description: "Prácticas transparentes y éticas como base de cada entrega.",
  },
  {
    icon: Target,
    title: "Impacto",
    description: "Medimos resultados reales y los convertimos en crecimiento.",
  },
  {
    icon: Sparkles,
    title: "Creatividad",
    description: "Ideas humanas potenciadas con automatización inteligente.",
  },
] as const;

export type ValueItem = (typeof values)[number];

export const sceneOrder = [
  { id: "historia", label: "Nuestra Historia" },
  { id: "mision", label: "Misión y Visión" },
  { id: "valores", label: "Valores" },
  { id: "equipo", label: "Nuestro Equipo" },
] as const;

export type SceneMeta = (typeof sceneOrder)[number];
