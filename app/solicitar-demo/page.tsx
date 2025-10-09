import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { DemoLandingSection } from "@/components/sections/demo-landing-section"

export const metadata = {
  title: "Solicitar demo gratuita | Crecen IA",
  description:
    "Descubre cómo la inteligencia artificial de Crecen IA impulsa tu negocio con nuestra demo gratuita y personalizada.",
}

export default function SolicitarDemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-brand-light/60 to-white">
      <Navbar />
      <div className="pt-28">
        <DemoLandingSection />
      </div>
      <Footer />
    </main>
  )
}
