"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

const journeyHighlights = [
  {
    title: "Inicial",
    description: "Automatiza la atención y tus primeras campañas para generar resultados rápidos.",
  },
  {
    title: "Standard",
    description: "Coordina tus canales de ventas y marketing con experiencias personalizadas 24/7.",
  },
  {
    title: "Premium",
    description: "Convierte la IA en un aliado estratégico para escalar operaciones completas.",
  },
]

const packages = [
  {
    name: "Paquete Inicial",
    badge: "Impulso",
    description: "Perfecto para negocios que buscan automatizar la atención y fidelizar clientes.",
    monthlyPrice: "€349",
    yearlyPrice: "€3.490",
    priceNote: "Configura tu ecosistema IA en menos de 30 días.",
    benefits: [
      "Chatbot multicanal con respuestas inteligentes.",
      "Campañas de marketing automatizadas listas para usar.",
      "Panel de resultados para seguir tus leads y conversiones.",
      "Capacitación para tu equipo y soporte continuo.",
    ],
    ctaLabel: "Hablar con un asesor",
  },
  {
    name: "Paquete Standard",
    badge: "Más elegido",
    description: "Pensado para marcas con flujo constante de clientes que necesitan escalar su servicio.",
    monthlyPrice: "€549",
    yearlyPrice: "€5.490",
    priceNote: "El paquete más completo para escalar resultados.",
    benefits: [
      "Experiencias personalizadas en todos tus canales digitales.",
      "Automatización end-to-end de reservas, pagos o seguimientos.",
      "Campañas inteligentes basadas en comportamientos reales.",
      "Soporte proactivo con optimizaciones mensuales.",
    ],
    ctaLabel: "Agendar demostración",
    featured: true,
  },
  {
    name: "Paquete Premium",
    badge: "Alta escala",
    description: "La opción integral para empresas que quieren un equipo de IA acompañando cada paso.",
    monthlyPrice: "€849",
    yearlyPrice: "€8.490",
    priceNote: "Diseñado para operaciones de alto volumen.",
    benefits: [
      "Diseño de experiencias conversacionales a medida.",
      "Automatizaciones avanzadas para operaciones complejas.",
      "Panel ejecutivo con insights y recomendaciones accionables.",
      "Consultor dedicado y soporte 24/7 para tu organización.",
    ],
    ctaLabel: "Diseñar plan a medida",
  },
]

export default function PaquetesPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-brand-light to-white">
      <Navbar />

      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
              Elige cómo quieres crecer en tu empresa con IA
            </h1>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-xl text-gray-700 leading-relaxed">
              Soluciones adaptadas a cada etapa de tu negocio. Desde la primera automatización hasta una estrategia
              integral, te acompañamos para que la IA trabaje a tu favor desde el primer día.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <p className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary mb-4">
              Ruta de crecimiento
            </p>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary mb-4">
              Empieza con lo esencial o da el salto completo
            </h2>
            <p className="font-inter text-lg text-gray-600">
              Nosotros nos adaptamos a ti. Escoge el punto de partida que mejor encaje con tus objetivos y escala a tu
              ritmo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {journeyHighlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border border-brand-primary/20 shadow-sm p-6 bg-white/90 flex flex-col gap-4">
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary">
                    {highlight.title}
                  </span>
                  <p className="font-inter text-sm text-gray-700 leading-relaxed">{highlight.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center mb-12"
          >
            <h3 className="font-orbitron text-3xl font-bold text-brand-primary mb-4">
              Tarifas simples, sin sorpresas
            </h3>
            <p className="font-inter text-base text-gray-600 mb-6">
              Nuestra tarifa es simple y transparente. Puedes cancelar en cualquier momento.
            </p>
            <div className="inline-flex items-center gap-2 bg-white rounded-full border border-brand-primary/30 px-2 py-1 shadow-sm">
              <button
                className={`px-4 py-2 text-sm font-semibold rounded-full transition ${
                  billingCycle === "monthly"
                    ? "bg-brand-primary text-white shadow"
                    : "text-gray-600 hover:text-brand-primary"
                }`}
                onClick={() => setBillingCycle("monthly")}
                type="button"
              >
                Facturación mensual
              </button>
              <button
                className={`px-4 py-2 text-sm font-semibold rounded-full transition ${
                  billingCycle === "yearly"
                    ? "bg-brand-primary text-white shadow"
                    : "text-gray-600 hover:text-brand-primary"
                }`}
                onClick={() => setBillingCycle("yearly")}
                type="button"
              >
                Facturación anual
              </button>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => {
              const isFeatured = Boolean(pkg.featured)
              const price = billingCycle === "monthly" ? pkg.monthlyPrice : pkg.yearlyPrice
              const priceCaption = billingCycle === "monthly" ? "Por mes" : "Por año"

              return (
                <motion.div
                  key={pkg.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="relative"
                >
                  <Card
                    className={`relative h-full overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                      isFeatured
                        ? "border-transparent bg-brand-primary text-white"
                        : "border-brand-primary/10 bg-white text-gray-900"
                    }`}
                  >
                    <div
                      className={`absolute inset-0 ${
                        isFeatured
                          ? "bg-brand-primary"
                          : "bg-gradient-to-br from-white via-white/95 to-brand-light/40"
                      }`}
                    />

                    <div className="relative z-10 p-8 flex flex-col h-full">
                      {pkg.badge && (
                        <span
                          className={`text-xs font-semibold uppercase tracking-[0.3em] mb-4 ${
                            isFeatured ? "text-white/70" : "text-brand-primary"
                          }`}
                        >
                          {pkg.badge}
                        </span>
                      )}

                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h3
                            className={`font-orbitron text-2xl font-bold ${
                              isFeatured ? "text-white" : "text-brand-primary"
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          <span className={isFeatured ? "text-white/70 text-sm" : "text-gray-500 text-sm"}>
                            {priceCaption}
                          </span>
                        </div>
                        <div
                          className={`rounded-xl px-4 py-2 text-lg font-bold ${
                            isFeatured ? "bg-white/20 text-white" : "bg-brand-primary/10 text-brand-primary"
                          }`}
                        >
                          {price}
                        </div>
                      </div>

                      <p className={`font-inter text-base mb-6 leading-relaxed ${isFeatured ? "text-white/90" : ""}`}>
                        {pkg.description}
                      </p>

                      <p
                        className={`font-roboto-mono text-xs uppercase tracking-[0.2em] mb-3 ${
                          isFeatured ? "text-white/70" : "text-gray-500"
                        }`}
                      >
                        Beneficios incluidos
                      </p>

                      <div className="flex-grow mb-6">
                        <ul className="space-y-3">
                          {pkg.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2">
                              <Check
                                className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                                  isFeatured ? "text-white" : "text-brand-primary"
                                }`}
                              />
                              <span className={`font-inter text-sm ${isFeatured ? "text-white/90" : "text-gray-700"}`}>
                                {benefit}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className={`text-sm mb-6 ${isFeatured ? "text-white/80" : "text-gray-500"}`}>
                        {pkg.priceNote}
                      </p>

                      <Button
                        className={`w-full font-roboto-mono text-lg py-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                          isFeatured
                            ? "bg-white text-brand-primary hover:bg-brand-light"
                            : "bg-brand-primary hover:bg-brand-secondary text-white"
                        }`}
                      >
                        {pkg.ctaLabel}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <Card className="relative overflow-hidden border-none shadow-2xl">
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to right, var(--brand-primary), var(--brand-secondary))" }}
              />
              <div className="relative z-10 p-12">
                <h3 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-6">
                  Haz que la IA trabaje para ti desde hoy
                </h3>
                <p className="font-inter text-xl text-white/90 mb-8">
                  Agenda una demo personalizada y te mostraremos cómo podemos transformar tus procesos, captar nuevos
                  clientes y escalar tu negocio con inteligencia.
                </p>
                <Button
                  asChild
                  className="bg-white text-brand-primary hover:bg-brand-light font-orbitron text-xl px-12 py-6 rounded-xl transition-all duration-300 hover:scale-110"
                >
                  <Link href="/solicitar-demo">Quiero mi demo gratuita</Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
