"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "María González",
    role: "Directora de Marketing",
    company: "TechCorp",
    quote: "CrecenIA transformó completamente nuestra atención al cliente. Ahora respondemos 24/7 sin aumentar costos.",
    image: "/professional-woman-diverse.png",
  },
  {
    name: "Carlos Ruiz",
    role: "CEO",
    company: "InnovaRetail",
    quote: "La automatización de procesos nos permitió reducir tareas manuales en un 70%. Increíble ROI.",
    image: "/professional-man.jpg",
  },
  {
    name: "Ana Martínez",
    role: "Gerente de Operaciones",
    company: "HotelPlus",
    quote: "El chatbot de reservas ha mejorado nuestra conversión y la experiencia de nuestros huéspedes.",
    image: "/professional-woman-smiling.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <div className="w-24 h-1 bg-brand-primary mx-auto mb-6" />
          <p className="font-inter text-lg text-brand-primary/70 leading-relaxed">Historias de éxito reales</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-10 md:p-16 bg-brand-light/50 backdrop-blur-lg shadow-xl border-none rounded-3xl">
                <Quote className="w-12 h-12 text-brand-primary/30 mb-8" />
                <p className="font-inter text-xl md:text-2xl text-brand-primary mb-10 text-pretty leading-relaxed">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover shadow-md"
                  />
                  <div>
                    <div className="font-orbitron font-bold text-brand-primary text-lg">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="font-inter text-brand-primary/60 text-sm">
                      {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-6 mt-10">
            <Button
              onClick={prev}
              variant="outline"
              size="icon"
              className="rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white bg-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-brand-primary w-8" : "bg-brand-primary/30 w-2"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            <Button
              onClick={next}
              variant="outline"
              size="icon"
              className="rounded-full border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white bg-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
