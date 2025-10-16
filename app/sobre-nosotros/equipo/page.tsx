import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CTAJoinSection } from "../../../components/pages/equipo/CTAJoinSection";
import { HeroSection } from "../../../components/pages/equipo/HeroSection";
import { TeamGrid } from "../../../components/pages/equipo/TeamGrid";
import { ValuesSection } from "../../../components/pages/equipo/ValuesSection";
import { teamMembers } from "../../../data/team/team-members";
import { teamValues } from "../../../data/team/team-values";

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
        ctaHref="/#contacto"
      />
      <Footer />
    </main>
  );
}
