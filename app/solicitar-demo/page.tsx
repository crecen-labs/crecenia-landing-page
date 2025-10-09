import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { DemoForm } from "@/components/pages/solicitar-demo/demo-form"
import { DemoHero } from "@/components/pages/solicitar-demo/demo-hero"
import { DemoHighlights } from "@/components/pages/solicitar-demo/demo-highlights"
import { DemoProcess } from "@/components/pages/solicitar-demo/demo-process"
import { DemoTestimonial } from "@/components/pages/solicitar-demo/demo-testimonial"

export const metadata = {
  title: "Solicitar demo gratuita | Crecen IA",
  description:
    "Descubre cómo la inteligencia artificial de Crecen IA impulsa tu negocio con nuestra demo gratuita y personalizada.",
}

export default function SolicitarDemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-brand-light/60 to-white">
      <Navbar />
      <section className="relative overflow-hidden bg-white pt-28 pb-24 sm:pb-32">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,rgba(61,43,255,0.12),transparent_55%)]" />
        <div className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(107,78,255,0.18),transparent_65%)] blur-2xl" />
        <div className="absolute -left-16 bottom-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(143,114,255,0.16),transparent_70%)] blur-3xl" />

        <div className="container relative z-10 mx-auto px-4">
          <DemoHero />
          <DemoHighlights />
          <DemoProcess />
          <DemoTestimonial />
          <DemoForm />
        </div>
      </section>
      <Footer />
    </main>
  )
}
