import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CTAJoinSection } from "../../../components/pages/equipo/CTAJoinSection";
import { HeroSection } from "../../../components/pages/equipo/HeroSection";
import { TeamGrid } from "../../../components/pages/equipo/TeamGrid";
import { ValuesSection } from "../../../components/pages/equipo/ValuesSection";
import type { TeamMember, TeamValue } from "../../../data/types";

const teamMembers: TeamMember[] = [
  {
    name: "Ana Garcia",
    role: "CEO y fundadora",
    bio: "Estratega de negocio con mas de una decada liderando programas de transformacion digital. Conecta la vision de Crecen IA con las necesidades reales de cada cliente.",
    image: "/professional-woman-ceo.png",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Carlos Mendoza",
    role: "CTO",
    bio: "Arquitecto de soluciones inteligentes. Disena y supervisa la infraestructura tecnica que sostiene nuestros copilotos y sistemas de automatizacion.",
    image: "/professional-man-cto-technology.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Laura Sanchez",
    role: "Head of Design",
    bio: "Lidera la experiencia de producto con un enfoque centrado en las personas. Convierte procesos complejos en servicios claros y agradables.",
    image: "/professional-woman-designer-smiling.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Miguel Torres",
    role: "Lead AI Engineer",
    bio: "Especialista en modelos de lenguaje y orquestacion de flujos inteligentes. Garantiza que cada despliegue sea fiable, explicable y seguro.",
    image: "/professional-engineer.png",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Sofia Ramirez",
    role: "Head of Marketing",
    bio: "Disena estrategias omnicanal basadas en datos para llevar las soluciones de Crecen IA a nuevos mercados con enfoque medible.",
    image: "/professional-woman-marketing.png",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Diego Fernandez",
    role: "Customer Success Lead",
    bio: "Acompana a cada cliente en la adopcion de la tecnologia asegurando impacto continuo, soporte proactivo y mejora constante.",
    image: "/professional-customer-service-man.png",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
];

const teamValues: TeamValue[] = [
  {
    title: "Colaboracion real",
    description: "Facilitamos espacios donde negocio, tecnologia y diseno trabajan juntos desde el primer dia.",
    icon: "handshake",
  },
  {
    title: "Tecnologia al servicio",
    description: "Seleccionamos herramientas y modelos que aportan valor tangible sin complejidad innecesaria.",
    icon: "cog",
  },
  {
    title: "Innovacion accesible",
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
        subtitle="Personas detras de la inteligencia que impulsa la automatizacion"
        description="Cada iniciativa de Crecen IA nace de un equipo cercano, multidisciplinar y comprometido con el impacto. Creemos en soluciones que combinan estrategia, diseno y tecnologia para generar valor duradero."
      />
      <TeamGrid members={teamMembers} />
      <ValuesSection values={teamValues} />
      <CTAJoinSection
        title="Quieres formar parte del equipo?"
        subtitle="Buscamos mentes curiosas que disfruten creando experiencias inteligentes y cercanas. Comparte tu perfil y conversemos."
        ctaLabel="Contactanos"
        ctaHref="/contacto"
      />
      <Footer />
    </main>
  );
}
