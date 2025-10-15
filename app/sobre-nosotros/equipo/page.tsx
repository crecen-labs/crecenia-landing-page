import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CTAJoinSection } from "../../../components/pages/equipo/CTAJoinSection";
import { HeroSection } from "../../../components/pages/equipo/HeroSection";
import { TeamGrid } from "../../../components/pages/equipo/TeamGrid";
import { ValuesSection } from "../../../components/pages/equipo/ValuesSection";
import type { TeamMember, TeamValue } from "../../../data/types";

const teamMembers: TeamMember[] = [
  {
    name: "César Suárez",
    role: "Director Técnico y Estratégico",
    bio: "Fundador y director técnico de Crecen IA. Une estrategia, automatización y diseño para transformar operaciones en resultados medibles.",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Markus Abramian",
    role: "Desarrollador de Inteligencia Artificial y Automatización",
    bio: "Especialista en IA aplicada. Diseña agentes que conectan datos, automatizan procesos y personalizan cada interacción.",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Joao Pedro",
    role: "Desarrollador Backend y Gestor Comercial",
    bio: "Desarrollador backend con foco comercial. Acompaña a los clientes desde la detección de necesidades hasta la integración definitiva.",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Edwin",
    role: "Diseñador Gráfico e Identidad Visual",
    bio: "Diseñador responsable de la identidad visual y las experiencias digitales. Garantiza consistencia en cada punto de contacto.",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Cristian Méndez",
    role: "Especialista en Marketing Digital y Comunicación",
    bio: "Estratega de marketing digital. Construye campañas y contenidos que amplifican la voz de Crecen IA en todos los canales.",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
];

const teamValues: TeamValue[] = [
  {
    title: "Colaboración real",
    description: "Facilitamos espacios donde negocio, tecnología y diseño trabajan juntos desde el primer día.",
    icon: "handshake",
  },
  {
    title: "Tecnología al servicio",
    description: "Seleccionamos herramientas y modelos que aportan valor tangible sin complejidad innecesaria.",
    icon: "cog",
  },
  {
    title: "Innovación accesible",
    description: "Traducimos la IA en experiencias claras para que cualquier equipo pueda adoptarla con confianza.",
    icon: "lightbulb",
  },
  {
    title: "Impacto sostenible",
    description: "Medimos cada entrega con indicadores de negocio y compromiso responsable con el entorno.",
    icon: "globe",
  },
];

export default function EquipoPage() {
  return (
    <main className="bg-brand-white text-brand-muted">
      <Header />
      <HeroSection
        title="Nuestro equipo"
        subtitle="Personas detrás de la inteligencia que impulsa la automatización"
        description="Cada iniciativa de Crecen IA nace de un equipo cercano, multidisciplinar y comprometido con el impacto. Creemos en soluciones que combinan estrategia, diseño y tecnología para generar valor duradero."
      />
      <TeamGrid members={teamMembers} />
      <ValuesSection values={teamValues} />
      <CTAJoinSection
        title="¿Quieres formar parte del equipo?"
        subtitle="Buscamos mentes curiosas que disfruten creando experiencias inteligentes y cercanas. Comparte tu perfil y conversemos."
        ctaLabel="Contáctanos"
        ctaHref="/contacto"
      />
      <Footer />
    </main>
  );
}
