import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CTAJoinSection } from "../../../components/pages/equipo/CTAJoinSection";
import { HeroSection } from "../../../components/pages/equipo/HeroSection";
import { TeamGrid } from "../../../components/pages/equipo/TeamGrid";
import { ValuesSection } from "../../../components/pages/equipo/ValuesSection";
import type { TeamMember, TeamValue } from "../../../data/types";

const teamMembers: TeamMember[] = [
  {
    name: "César Aramis Suárez Orizondo",
    role: "Director Técnico y Estratégico",
    bio: "Fundador y mente detrás de Crecen IA. Lidera la visión técnica y creativa de la agencia, integrando inteligencia artificial, automatización y desarrollo web para transformar ideas en soluciones con impacto real en las empresas.",
    image: "/images/team/cesar-aramis.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Markus",
    role: "Desarrollador de Inteligencia Artificial y Automatización",
    bio: "Especialista en sistemas inteligentes y automatización de procesos. Diseña y entrena los agentes IA que impulsan las soluciones de Crecen IA, conectando herramientas y optimizando flujos repetitivos para cada cliente.",
    image: "/images/team/markus-ai.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Joao",
    role: "Desarrollador Backend y Gestor Comercial",
    bio: "Fusiona su conocimiento técnico con un fuerte enfoque comercial. Acompaña a los clientes desde la primera reunión hasta la implementación final, asegurando integraciones fluidas y resultados medibles.",
    image: "/images/team/joao-backend.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "github", url: "https://github.com" },
    ],
  },
  {
    name: "Edwin",
    role: "Diseñador Gráfico e Identidad Visual",
    bio: "Responsable de la identidad visual de Crecen IA. Diseña materiales gráficos, contenidos para redes y experiencias visuales coherentes con la marca, manteniendo una comunicación atractiva y profesional.",
    image: "/images/team/edwin-design.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com" },
      { type: "x", url: "https://x.com" },
    ],
  },
  {
    name: "Cristian",
    role: "Especialista en Marketing Digital y Comunicación",
    bio: "Estratega de comunicación y marketing. Gestiona la presencia digital de Crecen IA, planifica campañas inteligentes con IA y crea contenido para conectar con las audiencias y potenciar la visibilidad de la marca.",
    image: "/images/team/cristian-marketing.jpg",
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
