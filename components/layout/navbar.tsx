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
              width={50}
              height={50}
              className="w-12 h-12 transition-transform group-hover:scale-110"
            />
          </Link>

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
