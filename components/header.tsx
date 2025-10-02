"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Settings, BarChart3, Mail, MessageSquare, Star, Users } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [showHeader, setShowHeader] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight
      const scrollY = window.scrollY

      const footer = document.querySelector("footer")
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const isFooterVisible = footerRect.top < window.innerHeight

        // Show header after hero but hide when footer is visible
        setShowHeader(scrollY > heroHeight && !isFooterVisible)
      } else {
        setShowHeader(scrollY > heroHeight)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    section?.scrollIntoView({ behavior: "smooth" })
  }

  const navItems = [
    { id: "chatbot-demo", label: "Demo", icon: MessageSquare, side: "left", type: "scroll" as const },
    { id: "servicios", label: "Servicios", icon: Settings, side: "left", type: "scroll" as const },
    { id: "casos-de-uso", label: "Casos de uso", icon: BarChart3, side: "right", type: "scroll" as const },
    { id: "testimonios", label: "Testimonios", icon: Star, side: "right", type: "scroll" as const },
    { id: "sobre-nosotros", label: "Sobre Nosotros", icon: Users, side: "right", type: "scroll" as const },
    { id: "contacto", label: "Contacto", icon: Mail, side: "right", type: "scroll" as const },
  ]

  const leftItems = navItems.filter((item) => item.side === "left")
  const rightItems = navItems.filter((item) => item.side === "right")

  return (
    <>
      <AnimatePresence>
        {showHeader && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-brand-primary/10 shadow-lg"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-center gap-12">
                {/* Left navigation icons */}
                <div className="flex items-center gap-8">
                  {leftItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="group relative text-white/80 hover:text-brand-accent transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Icon className="w-6 h-6 text-primary" />
                        {/* Tooltip */}
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-brand-primary/90 text-white text-xs font-inter px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                          {item.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>

                <motion.button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <motion.div
                    whileHover={{
                      filter: "drop-shadow(0 0 12px rgba(61, 43, 255, 0.6))",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <Image
                      src="/images/crecenia-logo.png"
                      alt="CrecenIA Logo"
                      width={48}
                      height={48}
                      className="w-12 h-12"
                    />
                  </motion.div>
                  {/* Tooltip for logo */}
                  <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-brand-primary/90 text-white text-xs font-inter px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                    Inicio
                  </span>
                </motion.button>

                {/* Right navigation icons */}
                <div className="flex items-center gap-8">
                  {rightItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className="group relative text-white/80 hover:text-brand-accent transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Icon className="w-6 h-6 text-primary" />
                        {/* Tooltip */}
                        <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-brand-primary/90 text-white text-xs font-inter px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
                          {item.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showHeader && (
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-t border-brand-primary/10 shadow-lg"
          >
            <div className="flex items-center justify-around px-4 py-4">
              <motion.button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center justify-center w-12 h-12 transition-opacity active:opacity-70"
                whileTap={{ scale: 0.9 }}
              >
                <Image src="/images/crecenia-logo.png" alt="Inicio" width={28} height={28} className="w-7 h-7" />
              </motion.button>

              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="flex items-center justify-center w-11 h-11 transition-opacity active:opacity-70"
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5 text-brand-primary" />
                  </motion.button>
                )
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
