"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { BookOpen, Rocket, Award, TrendingUp, ArrowRight } from "lucide-react"
import Link from "next/link"

const milestones = [
  {
    year: "2021",
    title: "El Comienzo",
    description:
      "CrecenIA nace de la visión de democratizar el acceso a la inteligencia artificial. Nuestros fundadores, con más de 15 años de experiencia combinada en tecnología y negocios, identificaron una brecha: las pequeñas y medianas empresas no tenían acceso a soluciones de IA de calidad.",
    icon: Rocket,
  },
  {
    year: "2022",
    title: "Primeros Éxitos",
    description:
      "Alcanzamos nuestros primeros 50 clientes, transformando negocios en sectores como retail, salud, educación y servicios profesionales. Implementamos más de 100 chatbots y automatizaciones que generaron ahorros de más de $2M en costos operativos.",
    icon: TrendingUp,
  },
  {
    year: "2023",
    title: "Expansión Internacional",
    description:
      "Llevamos nuestras soluciones más allá de las fronteras, expandiéndonos a México, Colombia, Argentina y Chile. Formamos alianzas estratégicas con líderes tecnológicos y ampliamos nuestro equipo a más de 25 especialistas en IA.",
    icon: Award,
  },
  {
    year: "2024",
    title: "Reconocimiento y Liderazgo",
    description:
      "Fuimos premiados como la mejor startup de IA del año por nuestra innovación y resultados comprobados. Superamos los 200 clientes activos y lanzamos nuevas soluciones de marketing inteligente y análisis predictivo que están revolucionando industrias.",
    icon: Award,
  },
]

export default function HistoriaPage() {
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
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Nuestra Historia</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              El viaje que nos convirtió en líderes de transformación digital con IA
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary mb-6">
                Cómo Todo Comenzó
              </h2>
              <div className="w-24 h-1 bg-brand-primary mb-6" />
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-4">
                En 2021, mientras las grandes corporaciones invertían millones en inteligencia artificial, las pequeñas
                y medianas empresas quedaban rezagadas. Nuestros fundadores vieron esta desigualdad y decidieron hacer
                algo al respecto.
              </p>
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                Con una laptop, mucha pasión y la convicción de que la IA debía ser accesible para todos, nació
                CrecenIA. Nuestro primer cliente fue una pequeña tienda de ropa que necesitaba automatizar su atención
                al cliente. Los resultados fueron inmediatos: 60% de reducción en costos y 40% de aumento en ventas.
              </p>
            </motion.div>

            {/* Timeline */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon
                return (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex gap-8"
                  >
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-white font-orbitron font-bold shadow-lg">
                        {milestone.year.slice(2)}
                      </div>
                      {index < milestones.length - 1 && <div className="w-1 flex-1 bg-brand-primary/20 mt-4" />}
                    </div>
                    <div className="flex-1 pb-12">
                      <div className="bg-gradient-to-br from-brand-light/30 to-white p-6 rounded-2xl shadow-lg border border-brand-primary/10">
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className="w-6 h-6 text-brand-primary" />
                          <h3 className="font-orbitron font-bold text-brand-primary text-2xl">{milestone.title}</h3>
                        </div>
                        <p className="font-inter text-brand-primary/70 leading-relaxed">{milestone.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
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
              Sé Parte de Nuestra Historia
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Únete a las empresas que ya están transformando su futuro con inteligencia artificial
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
