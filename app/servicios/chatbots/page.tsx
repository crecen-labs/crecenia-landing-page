"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Bot, MessageCircle, Clock, Globe, Zap, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: MessageCircle,
    title: "Conversaciones Naturales",
    description: "IA avanzada que entiende el contexto y responde como un humano",
  },
  {
    icon: Clock,
    title: "Disponibilidad 24/7",
    description: "Atiende a tus clientes en cualquier momento, sin interrupciones",
  },
  {
    icon: Globe,
    title: "Multicanal",
    description: "WhatsApp, Instagram, Facebook, web y más plataformas integradas",
  },
  {
    icon: Zap,
    title: "Respuestas Instantáneas",
    description: "Reduce tiempos de espera y mejora la satisfacción del cliente",
  },
]

const benefits = [
  "Reduce costos operativos hasta un 60%",
  "Aumenta la satisfacción del cliente",
  "Escala tu atención sin límites",
  "Captura leads automáticamente",
  "Integración con tu CRM existente",
  "Análisis y reportes en tiempo real",
]

export default function ChatbotsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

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
              <Bot className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Chatbots y Agentes IA</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Asistentes inteligentes que atienden a tus clientes 24/7 en todos tus canales digitales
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
                Beneficios para tu Negocio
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
                <Bot className="w-32 h-32 text-brand-primary" />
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
              ¿Listo para Automatizar tu Atención?
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Solicita una demo personalizada y descubre cómo un chatbot puede transformar tu negocio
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
