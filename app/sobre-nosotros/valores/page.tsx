"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Heart, Lightbulb, Shield, TrendingUp, Sparkles, Users, Target, Award, ArrowRight } from "lucide-react"
import Link from "next/link"

const coreValues = [
  {
    icon: Lightbulb,
    title: "Innovación Constante",
    description:
      "Nos mantenemos a la vanguardia de las tecnologías de IA, explorando continuamente nuevas soluciones para ofrecer a nuestros clientes las herramientas más avanzadas del mercado. La innovación no es solo lo que hacemos, es quiénes somos.",
    color: "from-purple-500/10 to-blue-500/10",
  },
  {
    icon: Shield,
    title: "Confianza y Transparencia",
    description:
      "Construimos relaciones duraderas basadas en la honestidad, la comunicación clara y el compromiso con la privacidad y seguridad de los datos de nuestros clientes. Tu confianza es nuestro activo más valioso.",
    color: "from-blue-500/10 to-cyan-500/10",
  },
  {
    icon: TrendingUp,
    title: "Resultados Medibles",
    description:
      "Cada proyecto está orientado a generar un ROI tangible. Medimos el éxito a través de métricas claras y objetivos alcanzables que impulsan el crecimiento real de tu negocio. Los números no mienten.",
    color: "from-green-500/10 to-emerald-500/10",
  },
  {
    icon: Sparkles,
    title: "Creatividad y Personalización",
    description:
      "No existen dos empresas iguales. Por eso, diseñamos soluciones únicas y personalizadas que se adaptan perfectamente a las necesidades específicas de cada cliente. Tu éxito es único, y nuestras soluciones también.",
    color: "from-pink-500/10 to-purple-500/10",
  },
  {
    icon: Users,
    title: "Colaboración y Empatía",
    description:
      "Trabajamos codo a codo con nuestros clientes, entendiendo sus desafíos y celebrando sus victorias. No somos solo proveedores, somos socios estratégicos comprometidos con tu éxito a largo plazo.",
    color: "from-orange-500/10 to-red-500/10",
  },
  {
    icon: Target,
    title: "Excelencia en Ejecución",
    description:
      "La calidad no es negociable. Desde el primer contacto hasta la implementación final, cada detalle importa. Nos esforzamos por superar expectativas en cada proyecto, sin excepciones.",
    color: "from-indigo-500/10 to-purple-500/10",
  },
]

export default function ValoresPage() {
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
              <Heart className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Nuestros Valores</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Los principios fundamentales que guían cada decisión y proyecto en CrecenIA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
              En CrecenIA, nuestros valores no son solo palabras en una pared. Son la brújula que orienta nuestras
              acciones, decisiones y relaciones. Cada miembro del equipo vive estos principios diariamente, asegurando
              que cada proyecto refleje lo mejor de quiénes somos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 bg-gradient-to-b from-brand-light/20 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {coreValues.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-primary/10"
                >
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6`}
                  >
                    <Icon className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="font-orbitron font-bold text-brand-primary text-2xl mb-4">{value.title}</h3>
                  <p className="font-inter text-brand-primary/70 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 p-12 rounded-2xl shadow-xl text-center">
              <Award className="w-16 h-16 text-brand-primary mx-auto mb-6" />
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary mb-6">
                Nuestro Compromiso
              </h2>
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                Estos valores no son aspiraciones futuras, son realidades presentes. Cada proyecto que emprendemos, cada
                cliente con el que trabajamos, y cada solución que desarrollamos está impregnada de estos principios. Es
                nuestra promesa y nuestra garantía de que recibirás no solo tecnología de vanguardia, sino también un
                socio comprometido con tu éxito.
              </p>
            </div>
          </motion.div>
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
              Trabaja con un Equipo que Comparte tus Valores
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Descubre cómo nuestros valores se traducen en resultados reales para tu negocio
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contacto">
                <Button
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Comienza tu Transformación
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
