"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Settings, BarChart3, Mail, MessageSquare, Star, Users, Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [showHeader, setShowHeader] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight
      const scrollY = window.scrollY

      const footer = document.querySelector("footer")
      if (footer) {
        const footerRect = footer.getBoundingClientRect()
        const isFooterVisible = footerRect.top < window.innerHeight

        setShowHeader(scrollY > heroHeight && !isFooterVisible)
      } else {
        setShowHeader(scrollY > heroHeight)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    section?.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { id: "chatbot-demo", label: "Demo", icon: MessageSquare, side: "left", type: "scroll" as const },
    { id: "servicios", label: "Servicios", icon: Settings, side: "left", type: "scroll" as const },
    { id: "casos-de-uso", label: "Casos de uso", icon: BarChart3, side: "left", type: "scroll" as const },
    { id: "testimonios", label: "Testimonios", icon: Star, side: "right", type: "scroll" as const },
    { id: "sobre-nosotros", label: "Sobre Nosotros", icon: Users, side: "right", type: "scroll" as const },
    { id: "contacto", label: "Contacto", icon: Mail, side: "right", type: "scroll" as const },
  ]

  const leftItems = navItems.filter((item) => item.side === "left")
  const rightItems = navItems.filter((item) => item.side === "right")

  return (
    <>
      {/* Desktop Header */}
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

      {/* Mobile Header */}
      <AnimatePresence>
        {showHeader && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-brand-primary/10 shadow-lg"
          >
            <div className="flex items-center justify-between px-4 py-3">
              {/* Logo */}
              <motion.button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" })
                  setIsMobileMenuOpen(false)
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Image src="/images/crecenia-logo.png" alt="CrecenIA" width={40} height={40} className="w-10 h-10" />
              </motion.button>

              {/* Hamburger Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-black"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden bg-white/95 backdrop-blur-xl border-t border-brand-primary/10"
                >
                  <nav className="py-2">
                    {navItems.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <motion.button
                          key={item.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => scrollToSection(item.id)}
                          className="w-full flex items-center gap-4 px-6 py-4 text-left text-gray-800 hover:bg-brand-primary/10 hover:text-brand-primary active:bg-brand-primary/20 transition-all duration-200"
                          whileTap={{ scale: 0.98 }}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="font-inter font-medium">{item.label}</span>
                        </motion.button>
                      )
                    })}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  )
}
