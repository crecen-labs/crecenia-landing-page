"use client"

import { Header } from "@/components/layout/header"
import { HeroSection } from "@/components/sections/hero-section"
import { ChatbotDemo } from "@/components/sections/chatbot-demo"
import { ServicesSection } from "@/components/sections/services-section"
import { UseCasesSection } from "@/components/sections/use-cases-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CTASection } from "@/components/sections/cta-section"
import { Footer } from "@/components/layout/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ChatbotDemo />
      <ServicesSection />
      <UseCasesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
