import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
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
    <main className="min-h-screen bg-gradient-to-b from-brand-light via-brand-light to-white">
      <Header />
      <section className="relative overflow-hidden py-28 px-4 sm:pb-32">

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
