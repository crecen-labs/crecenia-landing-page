"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Clock, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

import { SocialIconLink } from "@/components/ui/social-icon-link";

export function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="relative bg-brand-primary text-brand-light overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-secondary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Branding Section */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="font-orbitron text-3xl font-extrabold text-brand-light tracking-tight mb-4">
              CRECEN IA
            </div>
            <p className="text-brand-light font-inter text-sm leading-relaxed">
              Agencia digital especializada en inteligencia artificial,
              automatización y marketing.
            </p>
          </motion.div>

          {/* Navigation Links - Column 1 */}
          <motion.div variants={itemVariants}>
            <h3 className="font-orbitron text-lg font-bold mb-4">Navegación</h3>
            <nav className="flex flex-col gap-3">
              <Link
                href="/#inicio"
                className="text-brand-white hover:text-brand-muted transition-colors font-inter text-sm hover:translate-x-1 inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Inicio
                </span>
              </Link>
              <Link
                href="/#servicios"
                className="text-brand-white hover:text-brand-muted transition-colors font-inter text-sm hover:translate-x-1 inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Servicios
                </span>
              </Link>
              <Link
                href="/#casos-de-uso"
                className="text-brand-white hover:text-brand-muted transition-colors font-inter text-sm hover:translate-x-1 inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Casos de Uso
                </span>
              </Link>
              <Link
                href="/#paquetes"
                className="text-brand-white hover:text-brand-muted transition-colors font-inter text-sm hover:translate-x-1 inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Paquetes
                </span>
              </Link>
              <Link
                href="/#contacto"
                className="text-brand-white hover:text-brand-muted transition-colors font-inter text-sm hover:translate-x-1 inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Contacto
                </span>
              </Link>
            </nav>
          </motion.div>

          {/* Legal Links - Column 2 */}
          <motion.div variants={itemVariants}>
            <h3 className="font-orbitron text-lg font-bold mb-4">Legal</h3>
            <nav className="flex flex-col gap-3">
              <Link
                href="/terminos-y-condiciones"
                className="text-brand-white hover:text-brand-muted hover:translate-x-1 transition-colors font-inter text-sm  inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  {" "}
                  Términos y Condiciones
                </span>
              </Link>
              <Link
                href="/politica-de-privacidad"
                className="text-brand-white hover:text-brand-muted hover:translate-x-1 transition-colors font-inter text-sm inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Política de Privacidad
                </span>
              </Link>
              <Link
                href="/aviso-legal"
                className="text-brand-white hover:text-brand-muted hover:translate-x-1 transition-colors font-inter text-sm inline-block duration-300"
                style={{ width: "fit-content" }}
              >
                <span className="border-b-2 border-transparent hover:border-brand-muted transition-all duration-300">
                  Aviso Legal
                </span>
              </Link>
            </nav>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants}>
            <h3 className="font-orbitron text-lg font-bold mb-4">Contacto</h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:crecenia.agencia@gmail.com"
                className="flex items-center gap-2 text-brand-white hover:text-brand-muted transition-colors font-inter text-sm group"
              >
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span>crecenia.agencia@gmail.com</span>
              </a>
              <a
                href="tel:+34675423776"
                className="flex items-center gap-2 text-brand-white hover:text-brand-muted transition-colors font-inter text-sm group"
              >
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span>+34 675 42 37 76</span>
              </a>
              <div className="flex items-center gap-2 text-brand-white font-inter text-sm">
                <Clock className="w-4 h-4" />
                <span>Lun - Jue, 9:30 - 14:30</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Social Media Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-12 flex justify-center gap-6 border-b border-brand-light pb-12"
        >
          <SocialIconLink href="https://www.instagram.com/crecen.ia/" label="Instagram de Crecen IA">
            <Instagram className="h-5 w-5 text-white transition-transform group-hover:scale-110" />
          </SocialIconLink>
          <SocialIconLink href="https://www.linkedin.com/company/crecenia" label="LinkedIn de Crecen IA">
            <Linkedin className="h-5 w-5 text-white transition-transform group-hover:scale-110" />
          </SocialIconLink>
          <SocialIconLink href="https://www.tiktok.com/@crecen.ia" label="TikTok de Crecen IA">
            <svg
              className="h-5 w-5 text-white transition-transform group-hover:scale-110"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
            </svg>
          </SocialIconLink>
        </motion.div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center"
        >
          <p className="font-inter text-brand-white text-sm mb-2">
            © 2025 CrecenIA. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
