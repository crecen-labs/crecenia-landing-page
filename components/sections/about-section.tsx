"use client"

import { motion } from "framer-motion"
import { Lightbulb, Shield, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const values = [
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Soluciones de IA de vanguardia",
  },
  {
    icon: Shield,
    title: "Confianza",
    description: "Transparencia en cada proyecto",
  },
  {
    icon: TrendingUp,
    title: "Resultados",
    description: "ROI medible y tangible",
  },
  {
    icon: Sparkles,
    title: "Creatividad",
    description: "Diseño único y personalizado",
  },
]

export function AboutSection() {
  return (
    <section id="sobre-nosotros" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left column - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">Sobre Nosotros</h2>
            <div className="w-24 h-1 bg-brand-primary mb-8" />
            <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-6">
              En <span className="font-bold text-brand-primary">CrecenIA</span>, transformamos el futuro de las empresas
              a través de la inteligencia artificial. Nuestra misión es democratizar el acceso a tecnologías avanzadas,
              permitiendo que organizaciones de todos los tamaños alcancen su máximo potencial.
            </p>
            <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-8">
              Creemos en un mundo donde la IA no solo automatiza procesos, sino que potencia la creatividad humana y
              genera valor real para nuestros clientes.
            </p>
            <Link href="/sobre-nosotros">
              <Button
                size="lg"
                className="bg-brand-primary hover:bg-brand-primary/90 text-white font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Conócenos más
              </Button>
            </Link>
          </motion.div>

          {/* Right column - Values grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-primary/10"
                >
                  <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-brand-primary" />
                  </div>
                  <h3 className="font-orbitron font-bold text-brand-primary text-lg mb-2">{value.title}</h3>
                  <p className="font-inter text-sm text-brand-primary/70">{value.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
