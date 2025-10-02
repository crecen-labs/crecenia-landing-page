"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/images/crecenia-logo.png"
              alt="CrecenIA Logo"
              width={40}
              height={40}
              className="w-10 h-10 transition-transform group-hover:scale-110"
            />
            <span className="font-orbitron text-xl font-bold text-brand-primary">CrecenIA</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/#servicios"
              className="text-gray-700 hover:text-brand-primary transition-colors font-inter text-sm"
            >
              Servicios
            </Link>
            <Link
              href="/paquetes"
              className="text-gray-700 hover:text-brand-primary transition-colors font-inter text-sm"
            >
              Paquetes
            </Link>
            <Link
              href="/#sobre-nosotros"
              className="text-gray-700 hover:text-brand-primary transition-colors font-inter text-sm"
            >
              Sobre Nosotros
            </Link>
            <Link
              href="/#contacto"
              className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-primary/90 transition-colors font-inter text-sm font-medium"
            >
              Contacto
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <Link
            href="/"
            className="md:hidden text-brand-primary hover:text-brand-primary/80 transition-colors font-inter text-sm font-medium"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
