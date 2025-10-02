"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Instagram, Linkedin, Twitter } from "lucide-react"

export function CTASection() {
  return (
    <>
      {/* Main CTA Section - Purple Background */}
      <section id="cta-section" className="py-32 bg-brand-primary relative overflow-hidden">
        {/* Geometric decoration */}
        <div className="absolute top-12 left-12 w-24 h-24 opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="2" />
          </svg>
        </div>
        <div className="absolute bottom-12 right-12 w-32 h-32 opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect x="10" y="10" width="80" height="80" fill="none" stroke="white" strokeWidth="2" />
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
            <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-white mb-12 text-balance leading-tight">
              Lleva tu negocio al siguiente nivel con inteligencia artificial
            </h2>

            <Button
              size="lg"
              className="bg-white text-brand-primary hover:bg-white/90 font-inter font-semibold text-lg px-12 py-7 rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Solicita tu demo
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Social Media Section - White Background */}
      <section id="contacto" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="font-inter text-brand-primary/60 text-sm mb-6 uppercase tracking-wider">Síguenos</p>
            <div className="flex items-center justify-center gap-8">
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <Linkedin className="w-8 h-8 text-brand-primary/40 group-hover:text-brand-primary transition-colors duration-300" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <Instagram className="w-8 h-8 text-brand-primary/40 group-hover:text-brand-primary transition-colors duration-300" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <Twitter className="w-8 h-8 text-brand-primary/40 group-hover:text-brand-primary transition-colors duration-300" />
              </motion.a>
            </div>

            {/* Contact info - subtle and minimal */}
            <div className="mt-12 pt-8 border-t border-brand-primary/10">
              <p className="font-inter text-brand-primary/60 text-sm">
                <a href="mailto:crecenia.agencia@gmail.com" className="hover:text-brand-primary transition-colors">
                  crecenia.agencia@gmail.com
                </a>
                {" • "}
                <span>Lunes a Viernes, 9:00 – 18:00</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
