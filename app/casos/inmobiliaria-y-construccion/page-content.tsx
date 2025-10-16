"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CaseSection } from "@/components/pages/inmobiliaria-y-construccion/cases-section";
import { FinalCTA } from "@/components/pages/inmobiliaria-y-construccion/final-cta";
import { HeroSection } from "@/components/pages/inmobiliaria-y-construccion/hero-section";
import { JourneySection } from "@/components/pages/inmobiliaria-y-construccion/journey-section";
import { SolutionsSection } from "@/components/pages/inmobiliaria-y-construccion/solutions-section";
import {
  realEstateBenefitsCopy,
  realEstateCaseCopy,
  realEstateCaseStudies,
  realEstateFadeUp,
  realEstateFeatures,
  realEstateFinalCta,
  realEstateJourney,
  realEstateHero,
} from "@/data/use-cases/inmobiliaria-y-construccion";

export function InmobiliariaYConstruccionPageContent() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <HeroSection content={realEstateHero} motionPreset={realEstateFadeUp} />
      <SolutionsSection
        copy={realEstateBenefitsCopy}
        solutions={realEstateFeatures}
        motionPreset={realEstateFadeUp}
      />
      <JourneySection
        copy={realEstateJourney}
        motionPreset={realEstateFadeUp}
      />
      <CaseSection
        copy={realEstateCaseCopy}
        caseStudies={realEstateCaseStudies}
        motionPreset={realEstateFadeUp}
      />
      <FinalCTA content={realEstateFinalCta} />
      <Footer />
    </main>
  );
}
