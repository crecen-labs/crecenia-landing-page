"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ClosingCTA } from "@/components/pages/hosteleria-y-turismo/closing-cta"
import { HeroSection } from "@/components/pages/hosteleria-y-turismo/hero-section"
import { JourneySection } from "@/components/pages/hosteleria-y-turismo/journey-section"
import { SolutionsSection } from "@/components/pages/hosteleria-y-turismo/solutions-section"
import {
  hospitalityFadeUp,
  hospitalityHighlights,
  hospitalitySolutions,
} from "@/data/use-cases/hosteleria-y-turismo"

export function HosteleriaTurismoPageContent() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <HeroSection highlights={hospitalityHighlights} motionPreset={hospitalityFadeUp} />
      <SolutionsSection solutions={hospitalitySolutions} motionPreset={hospitalityFadeUp} />
      <JourneySection motionPreset={hospitalityFadeUp} />
      <ClosingCTA motionPreset={hospitalityFadeUp} />
      <Footer />
    </main>
  )
}

