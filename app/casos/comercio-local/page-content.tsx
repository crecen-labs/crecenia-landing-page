"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CTASection } from "@/components/pages/comercio-local/cta-section";
import { CaseList } from "@/components/pages/comercio-local/case-list";
import { FeatureGrid } from "@/components/pages/comercio-local/feature-grid";
import { HeroSection } from "@/components/pages/comercio-local/hero-section";
import {
  localCTAContent,
  localCaseStudies,
  localFadeUp,
  localFeatures,
  localHero,
} from "@/data/use-cases/comercio-local";

export function ComercioLocalPageContent() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <HeroSection content={localHero} motionPreset={localFadeUp} />
      <FeatureGrid
        title="Soluciones que automatizan tu día a día"
        description="Combinamos automatización y analítica para que tu comercio opere con fluidez, conectando stock, atención y marketing en una misma capa."
        features={localFeatures}
        motionPreset={localFadeUp}
      />
      <CaseList studies={localCaseStudies} motionPreset={localFadeUp} />
      <CTASection content={localCTAContent} />
      <Footer />
    </main>
  );
}

