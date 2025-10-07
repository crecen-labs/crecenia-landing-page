"use client"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { HeroSection } from "@/components/sections/hero-section"
import { ChatbotDemo } from "@/components/sections/chatbot-demo"
import { ServicesSection } from "@/components/sections/services-section"
import { GanchoHighlightSection } from "@/components/sections/gancho-highlight-section"
import { UseCasesSection } from "@/components/sections/use-cases-section"
import { PackagesSection } from "@/components/sections/packages-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { AboutSection } from "@/components/sections/about-section"
import { CTASection } from "@/components/sections/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ChatbotDemo />
      <ServicesSection />
      <GanchoHighlightSection />
      <PackagesSection />
      <UseCasesSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
