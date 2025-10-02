"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Zap, TrendingUp, Lightbulb, Play } from "lucide-react"
import { useRef } from "react"
import Link from "next/link"

const services = [
  {
    icon: Bot,
    title: "Chatbots y Agentes IA",
    description: "Asistentes inteligentes que atienden a tus clientes 24/7 en WhatsApp, Instagram, web y más.",
    action: "Ver demo",
    number: "01",
  },
  {
    icon: Zap,
    title: "Automatización de Procesos",
    description: "Elimina tareas repetitivas y libera tiempo para lo que realmente importa en tu negocio.",
    action: "Automatizar",
    number: "02",
  },
  {
    icon: TrendingUp,
    title: "Marketing Inteligente con IA",
    description: "Campañas personalizadas, análisis predictivo y optimización automática de tus estrategias.",
    action: "Ver demo",
    number: "03",
  },
  {
    icon: Lightbulb,
    title: "Consultoría Estratégica",
    description: "Te ayudamos a identificar oportunidades de IA y diseñar la hoja de ruta perfecta.",
    action: "Consultar",
    number: "04",
  },
]

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0, 1, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.8, 1, 1, 1, 0.8])
  const y = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [100, 0, 0, 0, -100])

  return (
    <motion.div ref={ref} style={{ opacity, scale, y }} className="min-h-screen flex items-center justify-center py-20">
      <Card className="relative max-w-5xl w-full mx-4 overflow-hidden border-none shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-brand-light/90 backdrop-blur-xl" />

        <div className="relative z-10 grid md:grid-cols-2 gap-8 p-8 md:p-12">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex flex-col justify-center space-y-6"
          >
            {/* Service number */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-3"
            >
              <span className="font-orbitron text-6xl font-bold text-brand-primary/20">{service.number}</span>
              <div className="w-16 h-1 bg-brand-primary" />
            </motion.div>

            {/* Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-brand-primary rounded-2xl"
            >
              <service.icon className="w-10 h-10 text-white" />
            </motion.div>

            {/* Title */}
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary"
            >
              {service.title}
            </motion.h3>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="font-inter text-lg text-gray-700 leading-relaxed"
            >
              {service.description}
            </motion.p>

            {/* Action button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Button className="bg-brand-primary hover:bg-brand-secondary text-white font-roboto-mono text-lg px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105">
                {service.action}
              </Button>
            </motion.div>
          </motion.div>

          {/* Right side - Demo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full aspect-video bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-2xl border-2 border-dashed border-brand-primary/30 flex flex-col items-center justify-center gap-4 p-8">
              <Play className="w-16 h-16 text-brand-primary/40" />
              <p className="font-roboto-mono text-brand-primary/60 text-center">Demo próximamente disponible</p>
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  )
}

export function ServicesSection() {
  return (
    <section id="servicios" className="relative bg-gradient-to-b from-brand-light via-white to-brand-light">
      {/* Section header */}
      <div className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">Nuestros Servicios</h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
          <p className="font-inter text-lg text-brand-primary/70 max-w-2xl mx-auto leading-relaxed">
            Soluciones de IA personalizadas para impulsar tu negocio
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative py-24 overflow-hidden"
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, var(--brand-primary), var(--brand-secondary), white)" }}
        />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Link href="/paquetes">
              <Button className="bg-white text-brand-primary hover:bg-brand-light font-orbitron text-xl px-12 py-8 rounded-2xl transition-all duration-300 hover:scale-110 shadow-2xl">
                Ver Paquetes y Precios
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
