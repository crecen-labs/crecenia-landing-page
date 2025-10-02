"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Lightbulb, Shield, TrendingUp, Sparkles, Users, Target, Rocket, Award } from "lucide-react"
import Link from "next/link"

const values = [
  {
    icon: Lightbulb,
    title: "Innovación Constante",
    description:
      "Nos mantenemos a la vanguardia de las tecnologías de IA, explorando continuamente nuevas soluciones para ofrecer a nuestros clientes las herramientas más avanzadas del mercado.",
  },
  {
    icon: Shield,
    title: "Confianza y Transparencia",
    description:
      "Construimos relaciones duraderas basadas en la honestidad, la comunicación clara y el compromiso con la privacidad y seguridad de los datos de nuestros clientes.",
  },
  {
    icon: TrendingUp,
    title: "Resultados Medibles",
    description:
      "Cada proyecto está orientado a generar un ROI tangible. Medimos el éxito a través de métricas claras y objetivos alcanzables que impulsan el crecimiento de tu negocio.",
  },
  {
    icon: Sparkles,
    title: "Creatividad y Personalización",
    description:
      "No existen dos empresas iguales. Por eso, diseñamos soluciones únicas y personalizadas que se adaptan perfectamente a las necesidades específicas de cada cliente.",
  },
]

const team = [
  {
    name: "Ana García",
    role: "CEO & Fundadora",
    image: "/professional-woman-diverse.png",
    description: "Experta en IA con 10+ años de experiencia",
  },
  {
    name: "Carlos Mendoza",
    role: "CTO",
    image: "/professional-man.jpg",
    description: "Arquitecto de soluciones de machine learning",
  },
  {
    name: "Laura Sánchez",
    role: "Head of Design",
    image: "/professional-woman-smiling.png",
    description: "Especialista en UX/UI y diseño conversacional",
  },
]

const milestones = [
  {
    year: "2021",
    title: "Fundación de CrecenIA",
    description: "Inicio de nuestra misión de democratizar la IA",
  },
  {
    year: "2022",
    title: "Primeros 50 Clientes",
    description: "Alcanzamos medio centenar de empresas transformadas",
  },
  {
    year: "2023",
    title: "Expansión Internacional",
    description: "Llevamos nuestras soluciones a Latinoamérica",
  },
  {
    year: "2024",
    title: "Reconocimiento de la Industria",
    description: "Premiados como mejor startup de IA del año",
  },
]

export default function AboutPage() {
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
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Sobre Nosotros</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Somos pioneros en transformación digital impulsada por inteligencia artificial
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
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
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-10 h-10 text-brand-primary" />
                <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary">Nuestra Misión</h2>
              </div>
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                Democratizar el acceso a tecnologías de inteligencia artificial de vanguardia, permitiendo que empresas
                de todos los tamaños puedan competir en la era digital. Creemos que la IA no debe ser un privilegio de
                grandes corporaciones, sino una herramienta accesible que impulse el crecimiento y la innovación en todo
                el ecosistema empresarial.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-16"
            >
              <div className="flex items-center gap-4 mb-6">
                <Rocket className="w-10 h-10 text-brand-primary" />
                <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary">Nuestra Visión</h2>
              </div>
              <p className="font-inter text-lg text-brand-primary/80 leading-relaxed">
                Ser la agencia líder en soluciones de IA en el mercado hispanohablante, reconocida por nuestra capacidad
                de transformar negocios a través de tecnología innovadora, diseño excepcional y un enfoque centrado en
                resultados medibles. Aspiramos a crear un futuro donde la inteligencia artificial potencie la
                creatividad humana y genere valor sostenible para nuestros clientes.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <Award className="w-10 h-10 text-brand-primary" />
                <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary">Nuestra Filosofía</h2>
              </div>
              <p className="font-inter text-lg text-brand-primary/70 leading-relaxed">
                Creemos en la transparencia, la colaboración y el aprendizaje continuo. Cada proyecto es una oportunidad
                para innovar, cada cliente es un socio estratégico, y cada desafío es una invitación a superar límites.
                Nos guiamos por la ética en el uso de la IA, priorizando siempre la privacidad, la seguridad y el
                impacto positivo en la sociedad.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-brand-light/30 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">Nuestros Valores</h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-lg text-brand-primary/70 leading-relaxed">
              Los principios que guían cada decisión y proyecto
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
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
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-xl flex items-center justify-center mb-6">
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

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <Users className="w-10 h-10 text-brand-primary" />
              <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary">Nuestro Equipo</h2>
            </div>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-lg text-brand-primary/70 leading-relaxed">
              Expertos apasionados por la innovación
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6 mx-auto w-48 h-48">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover shadow-xl border-4 border-brand-primary/20"
                  />
                </div>
                <h3 className="font-orbitron font-bold text-brand-primary text-xl mb-2">{member.name}</h3>
                <p className="font-inter text-brand-primary/80 font-semibold mb-2">{member.role}</p>
                <p className="font-inter text-sm text-brand-primary/60">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-gradient-to-b from-brand-light/30 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">Nuestro Camino</h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-lg text-brand-primary/70 leading-relaxed">
              Hitos que marcaron nuestra historia
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex gap-8 mb-12 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center text-white font-orbitron font-bold shadow-lg">
                    {milestone.year.slice(2)}
                  </div>
                  {index < milestones.length - 1 && <div className="w-1 flex-1 bg-brand-primary/20 mt-4" />}
                </div>
                <div className="flex-1 pb-12">
                  <h3 className="font-orbitron font-bold text-brand-primary text-2xl mb-2">{milestone.title}</h3>
                  <p className="font-inter text-brand-primary/70 leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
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
              ¿Listo para Transformar tu Negocio?
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Únete a las empresas que ya están creciendo con inteligencia artificial
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contacto">
                <Button
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Solicitar Demo
                </Button>
              </Link>
              <Link href="/#chatbot-demo">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-brand-primary font-inter font-semibold px-8 py-6 rounded-full transition-all duration-300 bg-transparent"
                >
                  Ver Demo Interactiva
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
