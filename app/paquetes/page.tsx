"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, TrendingDown } from "lucide-react"
import Link from "next/link"

const packages = [
  {
    name: "Paquete Starter",
    services: ["Chatbots y Agentes IA", "Automatización de Procesos"],
    individualPrice: 2500,
    packagePrice: 1999,
    savings: 20,
    features: [
      "1 Chatbot personalizado",
      "Integración con WhatsApp e Instagram",
      "2 automatizaciones de procesos",
      "Soporte técnico 24/7",
      "Actualizaciones mensuales",
    ],
    popular: false,
  },
  {
    name: "Paquete Growth",
    services: ["Chatbots y Agentes IA", "Automatización de Procesos", "Marketing Inteligente con IA"],
    individualPrice: 4500,
    packagePrice: 3299,
    savings: 27,
    features: [
      "2 Chatbots personalizados",
      "Integración multicanal completa",
      "5 automatizaciones de procesos",
      "Campañas de marketing con IA",
      "Análisis predictivo",
      "Soporte prioritario 24/7",
      "Actualizaciones semanales",
    ],
    popular: true,
  },
  {
    name: "Paquete Enterprise",
    services: [
      "Chatbots y Agentes IA",
      "Automatización de Procesos",
      "Marketing Inteligente con IA",
      "Consultoría Estratégica",
    ],
    individualPrice: 7000,
    packagePrice: 4999,
    savings: 29,
    features: [
      "Chatbots ilimitados",
      "Integración completa con todos tus sistemas",
      "Automatizaciones ilimitadas",
      "Suite completa de marketing con IA",
      "Consultoría estratégica mensual",
      "Hoja de ruta personalizada",
      "Soporte dedicado 24/7",
      "Actualizaciones en tiempo real",
    ],
    popular: false,
  },
]

export default function PaquetesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-brand-light to-white">
      <Navbar />

      {/* Hero section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">Paquetes y Precios</h1>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-xl text-gray-700 leading-relaxed">
              Ahorra hasta un 29% contratando múltiples servicios juntos. Elige el paquete perfecto para tu negocio.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <span className="bg-brand-accent text-white font-roboto-mono text-sm px-6 py-2 rounded-full shadow-lg">
                      Más Popular
                    </span>
                  </div>
                )}

                <Card
                  className={`relative h-full overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                    pkg.popular ? "border-brand-accent shadow-xl" : "border-brand-primary/20"
                  }`}
                >
                  {/* Glassmorphism background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white via-white/95 to-brand-light/50 backdrop-blur-sm" />

                  <div className="relative z-10 p-8 flex flex-col h-full">
                    {/* Package name */}
                    <h3 className="font-orbitron text-2xl font-bold text-brand-primary mb-4">{pkg.name}</h3>

                    {/* Services included */}
                    <div className="mb-6">
                      <p className="font-roboto-mono text-sm text-gray-600 mb-2">Incluye:</p>
                      <ul className="space-y-1">
                        {pkg.services.map((service, i) => (
                          <li key={i} className="font-inter text-sm text-gray-700">
                            • {service}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pricing */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="font-orbitron text-4xl font-bold text-brand-primary">€{pkg.packagePrice}</span>
                        <span className="font-inter text-gray-500 line-through">€{pkg.individualPrice}</span>
                      </div>
                      <div className="flex items-center gap-2 text-green-600">
                        <TrendingDown className="w-5 h-5" />
                        <span className="font-roboto-mono text-lg font-bold">Ahorra {pkg.savings}%</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex-grow mb-6">
                      <ul className="space-y-3">
                        {pkg.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
                            <span className="font-inter text-sm text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA button */}
                    <Button
                      className={`w-full font-roboto-mono text-lg py-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                        pkg.popular
                          ? "bg-brand-accent hover:bg-brand-accent/90 text-white"
                          : "bg-brand-primary hover:bg-brand-secondary text-white"
                      }`}
                    >
                      Solicitar Demo
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary text-center mb-12">
              Comparativa de Ahorro
            </h2>

            <Card className="overflow-hidden border-2 border-brand-primary/20">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-brand-primary text-white">
                    <tr>
                      <th className="font-orbitron text-left p-4">Paquete</th>
                      <th className="font-roboto-mono text-right p-4">Precio Individual</th>
                      <th className="font-roboto-mono text-right p-4">Precio Paquete</th>
                      <th className="font-roboto-mono text-right p-4">Ahorro</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {packages.map((pkg, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-brand-light/30 transition-colors">
                        <td className="font-inter p-4">{pkg.name}</td>
                        <td className="font-roboto-mono text-right p-4 text-gray-500 line-through">
                          €{pkg.individualPrice}
                        </td>
                        <td className="font-roboto-mono text-right p-4 text-brand-primary font-bold">
                          €{pkg.packagePrice}
                        </td>
                        <td className="font-roboto-mono text-right p-4 text-green-600 font-bold">{pkg.savings}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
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
                  ¿Listo para transformar tu negocio?
                </h3>
                <p className="font-inter text-xl text-white/90 mb-8">
                  Solicita tu demo gratuita con el paquete elegido y descubre cómo la IA puede impulsar tu crecimiento.
                </p>
                <Link href="/#contacto">
                  <Button className="bg-white text-brand-primary hover:bg-brand-light font-orbitron text-xl px-12 py-6 rounded-xl transition-all duration-300 hover:scale-110">
                    Solicitar Demo Gratuita
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
