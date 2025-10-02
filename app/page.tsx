"use client"

import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ChatbotDemo } from "@/components/chatbot-demo"
import { ServicesSection } from "@/components/services-section"
import { PackagesTeaserSection } from "@/components/packages-teaser-section"
import { UseCasesSection } from "@/components/use-cases-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AboutSection } from "@/components/about-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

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
