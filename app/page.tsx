"use client"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { HeroSection } from "@/components/sections/hero/hero-section"
import { ChatbotDemo } from "@/components/sections/chatbot-demo/chatbot-demo"
import { ServicesSection } from "@/components/sections/services/services-section"
import { UseCasesSection } from "@/components/sections/use-cases/use-cases-section"
import { PackagesSection } from "@/components/sections/packages/packages-section"
import { TestimonialsSection } from "@/components/sections/testimonials/testimonials-section"
import { AboutSection } from "@/components/sections/about/about-section"
import { CTASection } from "@/components/sections/cta/cta-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ChatbotDemo />
      <ServicesSection />
      <PackagesSection />
      <UseCasesSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
