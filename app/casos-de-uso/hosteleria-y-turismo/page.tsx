"use client"

import { hospitalityFadeUp, hospitalityHighlights, hospitalitySolutions } from "@/data/use-cases/hosteleria-y-turismo"
import { ClosingCTA } from "@/components/pages/hosteleria-y-turismo/closing-cta"
import { HeroSection } from "@/components/pages/hosteleria-y-turismo/hero-section"
import { JourneySection } from "@/components/pages/hosteleria-y-turismo/journey-section"
import { SolutionsSection } from "@/components/pages/hosteleria-y-turismo/solutions-section"

export default function HosteleriaTurismoPage() {
  return (
    <main className="bg-brand-light font-poppins text-brand-muted">
      <HeroSection highlights={hospitalityHighlights} motionPreset={hospitalityFadeUp} />
      <SolutionsSection solutions={hospitalitySolutions} motionPreset={hospitalityFadeUp} />
      <JourneySection motionPreset={hospitalityFadeUp} />
      <ClosingCTA motionPreset={hospitalityFadeUp} />
    </main>
  )
}
