"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Mail, Instagram, Linkedin, Clock } from "lucide-react"

export function CTASection() {
  return (
    <section id="cta-section" className="py-24 bg-brand-primary relative overflow-hidden">
      {/* Geometric decoration */}
      <div className="absolute top-12 left-12 w-24 h-24 opacity-10">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="2" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Lleva tu negocio al siguiente nivel con IA
          </h2>

          <div className="w-24 h-1 bg-white/50 mx-auto mb-8" />

          <p className="font-inter text-xl text-white/90 mb-12 leading-relaxed">
            Agenda una demo gratuita y descubre cómo la inteligencia artificial puede transformar tu empresa
          </p>

          <Button
            size="lg"
            className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold text-lg px-10 py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Agenda tu demo gratuita
          </Button>

          <div id="contacto" className="mt-20 grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <Mail className="w-10 h-10 text-brand-primary mb-4 mx-auto" />
              <div className="font-roboto-mono text-brand-primary font-bold mb-2 uppercase text-sm tracking-wider">
                Email
              </div>
              <a
                href="mailto:crecenia.agencia@gmail.com"
                className="font-inter text-brand-primary/70 hover:text-brand-primary transition-colors text-sm"
              >
                crecenia.agencia@gmail.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Instagram className="w-10 h-10 text-brand-primary" />
                <Linkedin className="w-10 h-10 text-brand-primary" />
              </div>
              <div className="font-roboto-mono text-brand-primary font-bold mb-2 uppercase text-sm tracking-wider">
                Redes Sociales
              </div>
              <div className="font-inter text-brand-primary/70 text-sm">Instagram • LinkedIn • TikTok</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <Clock className="w-10 h-10 text-brand-primary mb-4 mx-auto" />
              <div className="font-roboto-mono text-brand-primary font-bold mb-2 uppercase text-sm tracking-wider">
                Horario
              </div>
              <div className="font-inter text-brand-primary/70 text-sm">
                Lunes a Viernes
                <br />
                9:00 – 18:00
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
