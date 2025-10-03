"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Users, Linkedin, Mail, ArrowRight } from "lucide-react"
import Link from "next/link"

const team = [
  {
    name: "Ana García",
    role: "CEO & Fundadora",
    image: "/professional-woman-ceo.png",
    description:
      "Experta en IA con más de 10 años de experiencia en transformación digital. Lideró proyectos de IA en Fortune 500 antes de fundar CrecenIA.",
    linkedin: "#",
    email: "ana@crecenia.com",
  },
  {
    name: "Carlos Mendoza",
    role: "CTO",
    image: "/professional-man-cto-technology.jpg",
    description:
      "Arquitecto de soluciones de machine learning con doctorado en Ciencias de la Computación. Especialista en NLP y visión por computadora.",
    linkedin: "#",
    email: "carlos@crecenia.com",
  },
  {
    name: "Laura Sánchez",
    role: "Head of Design",
    image: "/professional-woman-designer-smiling.jpg",
    description:
      "Diseñadora UX/UI especializada en interfaces conversacionales. Creó experiencias de chatbot para más de 100 empresas.",
    linkedin: "#",
    email: "laura@crecenia.com",
  },
  {
    name: "Miguel Torres",
    role: "Lead AI Engineer",
    image: "/professional-engineer.png",
    description:
      "Ingeniero de IA con experiencia en desarrollo de modelos de lenguaje y sistemas de automatización inteligente.",
    linkedin: "#",
    email: "miguel@crecenia.com",
  },
  {
    name: "Sofia Ramírez",
    role: "Head of Marketing",
    image: "/professional-woman-marketing.png",
    description:
      "Estratega de marketing digital con enfoque en growth hacking y análisis de datos. Experta en campañas impulsadas por IA.",
    linkedin: "#",
    email: "sofia@crecenia.com",
  },
  {
    name: "Diego Fernández",
    role: "Customer Success Manager",
    image: "/professional-customer-service-man.png",
    description:
      "Especialista en éxito del cliente con pasión por ayudar a las empresas a maximizar el valor de sus inversiones en IA.",
    linkedin: "#",
    email: "diego@crecenia.com",
  },
]

export default function EquipoPage() {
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
              <Users className="w-10 h-10 text-white" />
            </div>
            <h1 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6">Nuestro Equipo</h1>
            <div className="w-24 h-1 bg-white mx-auto mb-8" />
            <p className="font-inter text-xl md:text-2xl text-white/90 leading-relaxed">
              Expertos apasionados por la innovación y comprometidos con tu éxito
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
              Detrás de cada proyecto exitoso hay un equipo de profesionales dedicados que combinan experiencia técnica
              con creatividad y pasión por la innovación. Conoce a las personas que hacen posible la transformación
              digital de nuestros clientes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 bg-gradient-to-b from-brand-light/20 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-brand-primary/10"
              >
                <div className="relative h-64 bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-orbitron font-bold text-brand-primary text-xl mb-2">{member.name}</h3>
                  <p className="font-inter text-brand-primary/80 font-semibold mb-4">{member.role}</p>
                  <p className="font-inter text-sm text-brand-primary/70 leading-relaxed mb-6">{member.description}</p>
                  <div className="flex gap-3">
                    <a
                      href={member.linkedin}
                      className="flex items-center justify-center w-10 h-10 bg-brand-primary/10 rounded-lg hover:bg-brand-primary/20 transition-colors"
                    >
                      <Linkedin className="w-5 h-5 text-brand-primary" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center justify-center w-10 h-10 bg-brand-primary/10 rounded-lg hover:bg-brand-primary/20 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-brand-primary" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-6">
              ¿Quieres Unirte al Equipo?
            </h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mb-8" />
            <p className="font-inter text-lg text-brand-primary/80 leading-relaxed mb-10">
              Siempre estamos buscando talento excepcional que comparta nuestra pasión por la innovación y el impacto
              positivo. Si crees que encajas con nuestro equipo, nos encantaría conocerte.
            </p>
            <Button
              size="lg"
              className="bg-brand-primary hover:bg-brand-primary/90 text-white font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Ver Oportunidades
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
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
              Trabaja con Expertos que se Preocupan
            </h2>
            <p className="font-inter text-xl text-white/90 leading-relaxed mb-10">
              Nuestro equipo está listo para ayudarte a transformar tu negocio con inteligencia artificial
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/#contacto">
                <Button
                  size="lg"
                  className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Agenda una Reunión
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
