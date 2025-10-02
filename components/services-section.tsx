"use client"

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Zap, TrendingUp, Lightbulb, Play, MessageCircle, CheckCircle, BarChart3, ArrowRight } from "lucide-react"
import { useRef, useState } from "react"

const services = [
  {
    icon: Bot,
    title: "Chatbots y Agentes IA",
    description: "Asistentes inteligentes que atienden a tus clientes 24/7 en WhatsApp, Instagram, web y más.",
    action: "Ver demo",
    number: "01",
    demoType: "chatbot" as const,
  },
  {
    icon: Zap,
    title: "Automatización de Procesos",
    description: "Elimina tareas repetitivas y libera tiempo para lo que realmente importa en tu negocio.",
    action: "Ver demo",
    number: "02",
    demoType: "automation" as const,
  },
  {
    icon: TrendingUp,
    title: "Marketing Inteligente con IA",
    description: "Campañas personalizadas, análisis predictivo y optimización automática de tus estrategias.",
    action: "Ver demo",
    number: "03",
    demoType: "marketing" as const,
  },
  {
    icon: Lightbulb,
    title: "Consultoría Estratégica",
    description: "Te ayudamos a identificar oportunidades de IA y diseñar la hoja de ruta perfecta.",
    action: "Ver demo",
    number: "04",
    demoType: "consulting" as const,
  },
]

function ChatbotDemo({ isActive }: { isActive: boolean }) {
  const messages = [
    { type: "user", text: "Hola, ¿tienen disponibilidad?" },
    { type: "bot", text: "¡Hola! Sí, tenemos disponibilidad. ¿En qué puedo ayudarte?" },
    { type: "user", text: "Necesito información sobre sus servicios" },
    { type: "bot", text: "Con gusto. Ofrecemos automatización, chatbots y marketing con IA. ¿Cuál te interesa?" },
  ]

  return (
    <div className="w-full h-full bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-4 flex flex-col">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-purple-200">
        <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
          <Bot className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-800">Asistente IA</p>
          <p className="text-[10px] text-green-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
            En línea
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-hidden">
        <AnimatePresence>
          {isActive &&
            messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.6, duration: 0.4 }}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-2 rounded-lg ${
                    msg.type === "user"
                      ? "bg-brand-primary text-white rounded-br-sm"
                      : "bg-white text-gray-800 rounded-bl-sm shadow-sm"
                  }`}
                >
                  <p className="text-xs">{msg.text}</p>
                </div>
              </motion.div>
            ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function AutomationDemo({ isActive }: { isActive: boolean }) {
  const steps = [
    { label: "Recibir solicitud", icon: MessageCircle },
    { label: "Procesar datos", icon: Zap },
    { label: "Generar respuesta", icon: CheckCircle },
    { label: "Enviar resultado", icon: ArrowRight },
  ]

  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 flex flex-col justify-center">
      <div className="space-y-3">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: idx * 0.4, duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: idx * 0.4 + 0.2, duration: 0.3 }}
              className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center shadow-lg flex-shrink-0"
            >
              <step.icon className="w-4 h-4 text-white" />
            </motion.div>

            <div className="flex-1 min-w-0">
              <motion.div
                initial={{ width: 0 }}
                animate={isActive ? { width: "100%" } : { width: 0 }}
                transition={{ delay: idx * 0.4 + 0.3, duration: 0.5 }}
                className="h-1.5 bg-brand-primary rounded-full"
              />
              <p className="text-xs font-medium text-gray-700 mt-1 truncate">{step.label}</p>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: idx * 0.4 + 0.8, duration: 0.3 }}
              className="flex-shrink-0"
            >
              <CheckCircle className="w-4 h-4 text-green-500" />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function MarketingDemo({ isActive }: { isActive: boolean }) {
  const metrics = [
    { label: "Conversión", value: "45%", increase: "+12%" },
    { label: "Engagement", value: "78%", increase: "+23%" },
    { label: "ROI", value: "3.2x", increase: "+45%" },
  ]

  return (
    <div className="w-full h-full bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-brand-primary" />
        <h4 className="font-semibold text-sm text-gray-800">Dashboard de Marketing</h4>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {metrics.map((metric, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: idx * 0.3, duration: 0.5 }}
            className="bg-white rounded-lg p-2 shadow-sm"
          >
            <p className="text-[10px] text-gray-500 mb-0.5">{metric.label}</p>
            <motion.p
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: idx * 0.3 + 0.2, duration: 0.4 }}
              className="text-lg font-bold text-brand-primary"
            >
              {metric.value}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: idx * 0.3 + 0.4, duration: 0.3 }}
              className="text-[10px] text-green-600 font-medium"
            >
              {metric.increase}
            </motion.p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="origin-left"
      >
        <div className="bg-white rounded-lg p-3 shadow-sm">
          <div className="flex items-end justify-between h-24 gap-1">
            {[40, 65, 45, 80, 70, 90].map((height, idx) => (
              <motion.div
                key={idx}
                initial={{ height: 0 }}
                animate={isActive ? { height: `${height}%` } : { height: 0 }}
                transition={{ delay: 1.2 + idx * 0.1, duration: 0.4 }}
                className="flex-1 bg-gradient-to-t from-brand-primary to-brand-secondary rounded-t-lg"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function ConsultingDemo({ isActive }: { isActive: boolean }) {
  const phases = [
    { title: "Análisis", duration: "Semana 1-2" },
    { title: "Estrategia", duration: "Semana 3-4" },
    { title: "Implementación", duration: "Semana 5-8" },
    { title: "Optimización", duration: "Continuo" },
  ]

  return (
    <div className="w-full h-full bg-gradient-to-br from-orange-50 to-purple-50 rounded-xl p-4 flex flex-col justify-center">
      <h4 className="font-semibold text-sm text-gray-800 mb-4 text-center">Hoja de Ruta Estratégica</h4>

      <div className="relative">
        {/* Timeline line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute top-4 left-0 right-0 h-0.5 bg-brand-primary origin-left"
        />

        <div className="space-y-4">
          {phases.map((phase, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: idx * 0.4, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isActive ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: idx * 0.4 + 0.2, duration: 0.3 }}
                className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center shadow-lg z-10 flex-shrink-0"
              >
                <span className="text-white font-bold text-xs">{idx + 1}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: idx * 0.4 + 0.3, duration: 0.4 }}
                className="flex-1 bg-white rounded-lg p-2 shadow-sm min-w-0"
              >
                <p className="font-semibold text-xs text-gray-800 truncate">{phase.title}</p>
                <p className="text-[10px] text-gray-500">{phase.duration}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ServiceCard({ service, index }: { service: (typeof services)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isDemoActive, setIsDemoActive] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0, 1, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [0.8, 1, 1, 1, 0.8])
  const y = useTransform(scrollYProgress, [0, 0.3, 0.5, 0.7, 1], [100, 0, 0, 0, -100])

  const handleDemoClick = () => {
    setIsDemoActive(false)
    setTimeout(() => setIsDemoActive(true), 100)
  }

  return (
    <motion.div ref={ref} style={{ opacity, scale, y }} className="min-h-screen flex items-center justify-center py-20">
      <Card className="relative max-w-4xl w-full mx-4 overflow-hidden border-none shadow-2xl">
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" />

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

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Button
                onClick={handleDemoClick}
                className="bg-brand-primary hover:bg-brand-secondary text-white font-roboto-mono text-lg px-8 py-6 rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Play className="w-5 h-5" />
                {service.action}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full min-h-[300px] h-full">
              {service.demoType === "chatbot" && <ChatbotDemo isActive={isDemoActive} />}
              {service.demoType === "automation" && <AutomationDemo isActive={isDemoActive} />}
              {service.demoType === "marketing" && <MarketingDemo isActive={isDemoActive} />}
              {service.demoType === "consulting" && <ConsultingDemo isActive={isDemoActive} />}
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  )
}

export function ServicesSection() {
  return (
    <section id="servicios" className="relative bg-brand-primary">
      {/* Section header */}
      <div className="container mx-auto px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-white mb-6">Nuestros Servicios</h2>
          <div className="w-24 h-1 bg-white mx-auto mb-6" />
          <p className="font-inter text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Soluciones de IA personalizadas para impulsar tu negocio
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>
    </section>
  )
}
