"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Target, Rocket, Award, ArrowRight, Compass, Star } from "lucide-react"
import Link from "next/link"

export default function MisionVisionPage() {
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
              <Target className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Misión y Visión</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Los principios que guían nuestro camino hacia el futuro
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid md:grid-cols-2 gap-12 items-center mb-24"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <Target className="w-12 h-12 text-brand-primary" />
                  <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary">Nuestra Misión</h2>
                </div>
                <div className="w-24 h-1 bg-brand-primary mb-6" />
                <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-4">
                  Democratizar el acceso a tecnologías de inteligencia artificial de vanguardia, permitiendo que
                  empresas de todos los tamaños puedan competir en la era digital.
                </p>
                <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                  Creemos que la IA no debe ser un privilegio de grandes corporaciones, sino una herramienta accesible
                  que impulse el crecimiento y la innovación en todo el ecosistema empresarial.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 p-12 rounded-2xl shadow-xl"
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <Compass className="w-32 h-32 text-brand-primary mb-6" />
                  <p className="font-orbitron text-2xl font-bold text-brand-primary text-center">
                    IA Accesible para Todos
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Vision Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-brand-secondary/10 to-brand-primary/10 p-12 rounded-2xl shadow-xl order-2 md:order-1"
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <Star className="w-32 h-32 text-brand-primary mb-6" />
                  <p className="font-orbitron text-2xl font-bold text-brand-primary text-center">
                    Líderes en Innovación
                  </p>
                </div>
              </motion.div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-4 mb-6">
                  <Rocket className="w-12 h-12 text-brand-primary" />
                  <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary">Nuestra Visión</h2>
                </div>
                <div className="w-24 h-1 bg-brand-primary mb-6" />
                <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-4">
                  Ser la agencia líder en soluciones de IA en el mercado hispanohablante, reconocida por nuestra
                  capacidad de transformar negocios a través de tecnología innovadora, diseño excepcional y un enfoque
                  centrado en resultados medibles.
                </p>
                <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                  Aspiramos a crear un futuro donde la inteligencia artificial potencie la creatividad humana y genere
                  valor sostenible para nuestros clientes, sus equipos y la sociedad en general.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-gradient-to-b from-brand-light/30 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <Award className="w-10 h-10 text-brand-primary" />
                <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary">Nuestra Filosofía</h2>
              </div>
              <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-brand-primary/10"
            >
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-6">
                Creemos en la <span className="font-bold text-brand-primary">transparencia</span>, la{" "}
                <span className="font-bold text-brand-primary">colaboración</span> y el{" "}
                <span className="font-bold text-brand-primary">aprendizaje continuo</span>. Cada proyecto es una
                oportunidad para innovar, cada cliente es un socio estratégico, y cada desafío es una invitación a
                superar límites.
              </p>
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                Nos guiamos por la <span className="font-bold text-brand-primary">ética en el uso de la IA</span>,
                priorizando siempre la privacidad, la seguridad y el impacto positivo en la sociedad. No solo
                construimos tecnología, construimos confianza y relaciones duraderas.
              </p>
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
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-white mb-6">Comparte Nuestra Visión</h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Únete a nosotros en la misión de transformar el futuro con inteligencia artificial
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
