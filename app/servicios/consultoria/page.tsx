"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Lightbulb, Compass, Rocket, LineChart, CheckCircle, ArrowRight, Target } from "lucide-react"
import Link from "next/link"

const phases = [
  {
    icon: Compass,
    title: "Análisis y Diagnóstico",
    description: "Evaluamos tu negocio para identificar oportunidades de IA con mayor impacto",
    duration: "Semana 1-2",
  },
  {
    icon: Target,
    title: "Estrategia Personalizada",
    description: "Diseñamos una hoja de ruta adaptada a tus objetivos y recursos",
    duration: "Semana 3-4",
  },
  {
    icon: Rocket,
    title: "Implementación Guiada",
    description: "Te acompañamos en cada paso de la ejecución de tu estrategia de IA",
    duration: "Semana 5-8",
  },
  {
    icon: LineChart,
    title: "Optimización Continua",
    description: "Medimos resultados y ajustamos la estrategia para maximizar el ROI",
    duration: "Continuo",
  },
]

const benefits = [
  "Evita errores costosos en tu transformación digital",
  "Identifica las mejores oportunidades de IA",
  "Prioriza proyectos según impacto y viabilidad",
  "Capacita a tu equipo en tecnologías de IA",
  "Obtén una ventaja competitiva sostenible",
  "Maximiza el retorno de inversión en IA",
]

export default function ConsultoriaPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-brand-primary to-brand-primary/80">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-2xl mb-6">
              <Lightbulb className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">
              Consultoría Estratégica en IA
            </h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Te ayudamos a identificar oportunidades de IA y diseñar la hoja de ruta perfecta para tu negocio
            </p>
          </motion.div>
        </div>
      </section>

      {/* Phases Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">Nuestro Proceso</h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {phases.map((phase, index) => {
              const Icon = phase.icon
              return (
                <motion.div
                  key={phase.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-brand-light/30 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-primary/10"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-7 h-7 text-brand-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-orbitron font-bold text-brand-primary text-xl mb-2">{phase.title}</h3>
                      <p className="font-inter text-sm text-brand-primary/60 font-semibold">{phase.duration}</p>
                    </div>
                  </div>
                  <p className="font-inter text-brand-primary/70 leading-relaxed">{phase.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-gradient-to-b from-brand-light/30 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <div className="aspect-square bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-xl flex items-center justify-center">
                <Lightbulb className="w-32 h-32 text-brand-primary" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">
                Beneficios de Nuestra Consultoría
              </h2>
              <div className="w-24 h-1 bg-brand-primary mb-8" />
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-brand-primary flex-shrink-0 mt-0.5" />
                    <p className="font-inter text-lg text-brand-primary/80">{benefit}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-brand-primary to-brand-primary/80">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6">
              ¿Listo para Diseñar tu Estrategia de IA?
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Agenda una sesión estratégica gratuita y descubre el potencial de la IA en tu negocio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contacto">
                <Button
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Agendar Sesión Gratuita
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
