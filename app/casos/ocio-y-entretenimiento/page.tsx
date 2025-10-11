"use client";

import {
  leisureCTAContent,
  leisureCaseStudies,
  leisureFadeUp,
  leisureFeatures,
  leisureHero,
} from "@/data/use-cases/ocio-y-entretenimiento";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/pages/ocio-y-entretenimiento/hero-section";
import { FeatureList } from "@/components/pages/ocio-y-entretenimiento/feature-list";
import { CaseGallery } from "@/components/pages/ocio-y-entretenimiento/case-gallery";
import { CTASection } from "@/components/pages/ocio-y-entretenimiento/cta-section";

export default function OcioYEntretenimientoPage() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <HeroSection content={leisureHero} motionPreset={leisureFadeUp} />
      <FeatureList
        title="Programas experiencias memorables con automatización y data"
        description="Sincronizamos promoción, reservas y experiencia en vivo para que puedas planificar tu agenda con semanas de antelación."
        features={leisureFeatures}
        motionPreset={leisureFadeUp}
      />
      <CaseGallery studies={leisureCaseStudies} motionPreset={leisureFadeUp} />
      <CTASection content={leisureCTAContent} />
      <Footer />
    </main>
  );
}
