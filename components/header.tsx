"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import {
  Menu,
  X,
  ChevronDown,
  Bot,
  Zap,
  TrendingUp,
  Lightbulb,
  BookOpen,
  Target,
  Heart,
  UsersRound,
} from "lucide-react"
import Image from "next/image"

const serviciosSubmenu = [
  { id: "chatbots", label: "Chatbots y Agentes IA", icon: Bot, href: "/servicios/chatbots" },
  { id: "automatizacion", label: "Automatización de Procesos", icon: Zap, href: "/servicios/automatizacion" },
  { id: "marketing", label: "Marketing Inteligente", icon: TrendingUp, href: "/servicios/marketing" },
  { id: "consultoria", label: "Consultoría Estratégica", icon: Lightbulb, href: "/servicios/consultoria" },
]

const sobreNosotrosSubmenu = [
  { id: "historia", label: "Nuestra Historia", icon: BookOpen, href: "/sobre-nosotros/historia" },
  { id: "mision", label: "Misión y Visión", icon: Target, href: "/sobre-nosotros/mision-vision" },
  { id: "valores", label: "Valores", icon: Heart, href: "/sobre-nosotros/valores" },
  { id: "equipo", label: "Equipo", icon: UsersRound, href: "/sobre-nosotros/equipo" },
]

export function Header() {
  const [showHeader, setShowHeader] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpandedMenu, setMobileExpandedMenu] = useState<string | null>(null)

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
    setActiveDropdown(null)
  }

  const navItems = [
    { id: "inicio", label: "Inicio", type: "scroll" as const },
    { id: "servicios", label: "Servicios", type: "dropdown" as const, submenu: serviciosSubmenu },
    { id: "sobre-nosotros", label: "Sobre Nosotros", type: "dropdown" as const, submenu: sobreNosotrosSubmenu },
    { id: "casos-de-uso", label: "Casos de Uso", type: "scroll" as const },
    { id: "contacto", label: "Contacto", type: "scroll" as const },
  ]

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
            className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg"
          >
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                {/* Logo */}
                <motion.button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="relative group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Image
                    src="/images/crecenia-logo.png"
                    alt="CrecenIA Logo"
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </motion.button>

                {/* Navigation */}
                <nav className="flex items-center gap-8">
                  {navItems.map((item) => (
                    <div
                      key={item.id}
                      className="relative"
                      onMouseEnter={() => item.type === "dropdown" && setActiveDropdown(item.id)}
                      onMouseLeave={() => item.type === "dropdown" && setActiveDropdown(null)}
                    >
                      {item.type === "scroll" ? (
                        <motion.button
                          onClick={() => scrollToSection(item.id)}
                          className="relative text-white/90 hover:text-white font-inter font-medium text-sm transition-colors group"
                          whileHover={{ scale: 1.05 }}
                        >
                          {item.label}
                          <motion.span
                            className="absolute -bottom-1 left-0 h-0.5 bg-brand-primary"
                            initial={{ width: 0 }}
                            whileHover={{ width: "100%" }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.button>
                      ) : (
                        <>
                          <button
                            onClick={() => scrollToSection(item.id)}
                            className="flex items-center gap-1 text-white/90 hover:text-white font-inter font-medium text-sm transition-colors group"
                          >
                            {item.label}
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                activeDropdown === item.id ? "rotate-180" : ""
                              }`}
                            />
                            <motion.span
                              className="absolute -bottom-1 left-0 h-0.5 bg-brand-primary"
                              initial={{ width: 0 }}
                              animate={{ width: activeDropdown === item.id ? "100%" : 0 }}
                              transition={{ duration: 0.3 }}
                            />
                          </button>

                          {/* Dropdown Menu */}
                          <AnimatePresence>
                            {activeDropdown === item.id && item.submenu && (
                              <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full left-0 mt-2 w-64 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-xl overflow-hidden"
                              >
                                {item.submenu.map((subItem, index) => {
                                  const Icon = subItem.icon
                                  return (
                                    <Link key={subItem.id} href={subItem.href}>
                                      <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-left text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 cursor-pointer"
                                        whileHover={{ x: 4 }}
                                      >
                                        <Icon className="w-5 h-5 text-brand-primary" />
                                        <span className="font-inter text-sm">{subItem.label}</span>
                                      </motion.div>
                                    </Link>
                                  )
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      )}
                    </div>
                  ))}

                  {/* CTA Button */}
                  <motion.button
                    onClick={() => scrollToSection("contacto")}
                    className="relative px-6 py-2.5 bg-brand-primary text-white font-inter font-semibold text-sm rounded-lg overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.span
                      className="absolute inset-0 bg-brand-primary"
                      whileHover={{
                        boxShadow: "0 0 20px rgba(61, 43, 255, 0.6), 0 0 40px rgba(61, 43, 255, 0.4)",
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    <span className="relative z-10">Solicita tu demo</span>
                  </motion.button>
                </nav>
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
            className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg"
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
                className="p-2 text-white"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden bg-white/95 backdrop-blur-xl border-t border-white/20"
                >
                  <nav className="py-2">
                    {navItems.map((item, index) => (
                      <div key={item.id}>
                        {item.type === "scroll" ? (
                          <motion.button
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => scrollToSection(item.id)}
                            className="w-full flex items-center gap-4 px-6 py-4 text-left text-gray-800 hover:bg-brand-primary/10 hover:text-brand-primary active:bg-brand-primary/20 transition-all duration-200"
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="font-inter font-medium">{item.label}</span>
                          </motion.button>
                        ) : (
                          <>
                            {/* Accordion Toggle */}
                            <motion.button
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              onClick={() => setMobileExpandedMenu(mobileExpandedMenu === item.id ? null : item.id)}
                              className="w-full flex items-center justify-between px-6 py-4 text-left text-gray-800 hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-200"
                              whileTap={{ scale: 0.98 }}
                            >
                              <span className="font-inter font-medium">{item.label}</span>
                              <ChevronDown
                                className={`w-5 h-5 transition-transform duration-200 ${
                                  mobileExpandedMenu === item.id ? "rotate-180" : ""
                                }`}
                              />
                            </motion.button>

                            {/* Accordion Content */}
                            <AnimatePresence>
                              {mobileExpandedMenu === item.id && item.submenu && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden bg-gray-50"
                                >
                                  {item.submenu.map((subItem) => {
                                    const Icon = subItem.icon
                                    return (
                                      <Link key={subItem.id} href={subItem.href}>
                                        <motion.div
                                          onClick={() => setIsMobileMenuOpen(false)}
                                          className="w-full flex items-center gap-3 px-10 py-3 text-left text-gray-700 hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-200 cursor-pointer"
                                          whileTap={{ scale: 0.98 }}
                                        >
                                          <Icon className="w-4 h-4 text-brand-primary" />
                                          <span className="font-inter text-sm">{subItem.label}</span>
                                        </motion.div>
                                      </Link>
                                    )
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        )}
                      </div>
                    ))}

                    {/* Mobile CTA Button */}
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: navItems.length * 0.05 }}
                      onClick={() => scrollToSection("contacto")}
                      className="w-full mx-6 my-4 px-6 py-3 bg-brand-primary text-white font-inter font-semibold text-sm rounded-lg"
                      whileTap={{ scale: 0.98 }}
                    >
                      Solicita tu demo
                    </motion.button>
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
