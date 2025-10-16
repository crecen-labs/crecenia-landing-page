"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { TrendingUp, Target, BarChart3, CheckCircle, ArrowRight, Sparkles, Mail } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Target,
    title: "Segmentación Inteligente",
    description: "IA que identifica y agrupa a tu audiencia para campañas ultra-personalizadas",
  },
  {
    icon: BarChart3,
    title: "Análisis Predictivo",
    description: "Anticipa tendencias y comportamientos para tomar decisiones estratégicas",
  },
  {
    icon: Mail,
    title: "Campañas Automatizadas",
    description: "Email marketing, redes sociales y anuncios optimizados automáticamente",
  },
  {
    icon: Sparkles,
    title: "Contenido Generado por IA",
    description: "Crea copys, imágenes y videos con inteligencia artificial avanzada",
  },
]

const benefits = [
  "Aumenta conversiones hasta un 300%",
  "Reduce costos de adquisición (CAC)",
  "Personalización a escala masiva",
  "ROI medible en tiempo real",
  "A/B testing automático continuo",
  "Optimización de presupuesto publicitario",
]

export default function MarketingPage() {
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
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">
              Marketing Inteligente con IA
            </h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Campañas personalizadas, análisis predictivo y optimización automática de tus estrategias
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">
              Características Principales
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-brand-light/30 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-primary/10"
                >
                  <div className="w-14 h-14 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-brand-primary" />
                  </div>
                  <h3 className="font-orbitron font-bold text-brand-primary text-lg mb-3">{feature.title}</h3>
                  <p className="font-inter text-brand-primary/70 text-sm leading-relaxed">{feature.description}</p>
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
            >
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">
                Resultados Comprobados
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

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <div className="aspect-square bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-32 h-32 text-brand-primary" />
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
              ¿Listo para Potenciar tu Marketing?
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Descubre cómo la IA puede multiplicar tus resultados de marketing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contacto">
                <Button
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Solicitar Demo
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
