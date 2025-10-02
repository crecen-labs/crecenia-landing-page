"use client"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { PackagesTeaserSection } from "@/components/sections/packages-teaser-section"
import { AboutSection } from "@/components/sections/about-section"
import { ChatbotDemo } from "@/components/sections/chatbot-demo"
import { CTASection } from "@/components/sections/cta-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ServicesSection } from "@/components/sections/services-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { UseCasesSection } from "@/components/sections/use-cases-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ChatbotDemo />
      <ServicesSection />
      <PackagesTeaserSection />
      <UseCasesSection />
      <TestimonialsSection />
      <AboutSection />
      <CTASection />
      <Footer />
    </main>
  )
}
