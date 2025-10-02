"use client"

import { motion, useInView } from "framer-motion"
import { Card } from "@/components/ui/card"
import {
  UtensilsCrossed,
  Home,
  ShoppingBag,
  Clock,
  TrendingUp,
  MessageSquare,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true
      let startTime: number | null = null
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return { count, ref }
}

function MetricCard({
  metric,
  index,
}: { metric: { value: number; suffix: string; label: string; icon: LucideIcon }; index: number }) {
  const { count, ref } = useCountUp(metric.value)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border-brand-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
        <metric.icon className="w-12 h-12 text-brand-primary mx-auto mb-4" />
        <div className="font-orbitron text-5xl md:text-6xl font-bold text-brand-primary mb-2">
          {count}
          {metric.suffix}
        </div>
        <p className="font-inter text-brand-primary/70 font-medium">{metric.label}</p>
      </Card>
    </motion.div>
  )
}

const sectors = [
  {
    icon: UtensilsCrossed,
    title: "Hostelería y Restaurantes",
    problem: "Llamadas perdidas, reservas mal gestionadas, clientes insatisfechos",
    solution: "Chatbot inteligente que gestiona reservas 24/7, responde consultas y envía confirmaciones automáticas",
    result: "+30% reservas",
  },
  {
    icon: Home,
    title: "Inmobiliaria y Construcción",
    problem: "Leads sin calificar, seguimiento manual, pérdida de oportunidades",
    solution: "Sistema automatizado que califica leads, programa visitas y hace seguimiento personalizado",
    result: "-20h semanales",
  },
  {
    icon: ShoppingBag,
    title: "Comercio Local",
    problem: "Atención limitada, consultas repetitivas, bajo engagement digital",
    solution: "Asistente virtual que atiende consultas, recomienda productos y gestiona pedidos en múltiples canales",
    result: "3x conversiones",
  },
]

const metrics = [
  { value: 24, suffix: "/7", label: "Atención automática", icon: Clock },
  { value: 70, suffix: "%", label: "Menos tareas manuales", icon: TrendingUp },
  { value: 3, suffix: "x", label: "Más conversiones en campañas", icon: MessageSquare },
]

export function UseCasesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#f5f5f7]">
      <div className="container mx-auto px-4">
        {/* SECTION 1: CASOS DE USO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4">Casos de Uso</h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto mb-4" />
          <p className="font-inter text-lg text-brand-primary/70 max-w-2xl mx-auto">
            Soluciones reales para sectores clave
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-32">
          {sectors.map((sector, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="p-8 h-full bg-white/80 backdrop-blur-sm border-brand-primary/10 shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Icon and title */}
                <div className="flex flex-col items-center mb-6">
                  <div className="p-4 bg-brand-primary/10 rounded-2xl mb-4">
                    <sector.icon className="w-10 h-10 text-brand-primary" />
                  </div>
                  <h3 className="font-orbitron text-xl font-bold text-brand-primary text-center">{sector.title}</h3>
                </div>

                {/* Problem → Solution → Result flow */}
                <div className="space-y-6">
                  {/* Problem */}
                  <div>
                    <div className="inline-block px-3 py-1 bg-brand-primary/10 rounded-full mb-2">
                      <span className="font-orbitron text-xs font-bold text-brand-primary">DESAFÍO</span>
                    </div>
                    <p className="font-inter text-sm text-brand-primary/60 leading-relaxed">{sector.problem}</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center">
                    <ArrowRight className="w-5 h-5 text-brand-primary/30" />
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="inline-block px-3 py-1 bg-brand-primary/20 rounded-full mb-2">
                      <span className="font-orbitron text-xs font-bold text-brand-primary">SOLUCIÓN</span>
                    </div>
                    <p className="font-inter text-sm text-brand-primary/80 leading-relaxed">{sector.solution}</p>
                  </div>

                  {/* Arrow */}
                  <div className="flex justify-center">
                    <ArrowRight className="w-5 h-5 text-brand-primary/30" />
                  </div>

                  {/* Result */}
                  <div className="text-center pt-4 border-t border-brand-primary/10">
                    <div className="font-orbitron text-3xl font-bold text-brand-primary">{sector.result}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* SECTION 2: BENEFICIOS CLAVE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4">
            Beneficios Clave Medibles
          </h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto mb-4" />
          <p className="font-inter text-lg text-brand-primary/70 max-w-2xl mx-auto">
            Resultados cuantificables que transforman tu negocio
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 md:p-12 bg-white/80 backdrop-blur-sm border-brand-primary/10 shadow-xl">
            <h3 className="font-orbitron text-2xl md:text-3xl font-bold text-brand-primary text-center mb-10">
              Transformación con CrecenIA
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Before */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="space-y-4"
              >
                <div className="inline-block px-4 py-2 bg-brand-primary/10 rounded-full">
                  <span className="font-orbitron text-sm font-bold text-brand-primary/60">ANTES</span>
                </div>
                <div className="p-6 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
                  <p className="font-inter text-brand-primary/70 leading-relaxed">
                    Procesos manuales, pérdida de tiempo, clientes insatisfechos
                  </p>
                </div>
              </motion.div>

              {/* After */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-4"
              >
                <div className="inline-block px-4 py-2 bg-brand-primary/20 rounded-full">
                  <span className="font-orbitron text-sm font-bold text-brand-primary">DESPUÉS</span>
                </div>
                <div className="p-6 bg-brand-primary/10 rounded-2xl border border-brand-primary/20">
                  <p className="font-inter text-brand-primary leading-relaxed font-medium">
                    Procesos automáticos, ahorro de tiempo, más clientes satisfechos
                  </p>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
