"use client";

import {
  realEstateBenefitsCopy,
  realEstateCaseCopy,
  realEstateCaseStudies,
  realEstateFadeUp,
  realEstateFeatures,
  realEstateFinalCta,
  realEstateHero,
} from "@/data/use-cases/inmobiliaria-y-construccion";
import { BenefitsSection } from "@/components/pages/inmobiliaria-y-construccion/benefits-section";
import { CaseSection } from "@/components/pages/inmobiliaria-y-construccion/cases-section";
import { FinalCTA } from "@/components/pages/inmobiliaria-y-construccion/final-cta";
import { HeroSection } from "@/components/pages/inmobiliaria-y-construccion/hero-section";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function InmobiliariaYConstruccionPage() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <HeroSection content={realEstateHero} motionPreset={realEstateFadeUp} />
      <BenefitsSection
        copy={realEstateBenefitsCopy}
        features={realEstateFeatures}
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
