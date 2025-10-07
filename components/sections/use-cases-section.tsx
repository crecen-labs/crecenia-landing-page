"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const useCases = [
  {
    title: "Hostelería y Turismo",
    caption: "Reservas automáticas 24/7.",
    image: "/images/casos/hosteleria.jpg",
  },
  {
    title: "Inmobiliarias y Construcción",
    caption: "Leads filtrados y visitas organizadas con IA.",
    image: "/images/casos/inmobiliaria.jpg",
  },
  {
    title: "Comercio Local",
    caption: "Campañas que entienden a tus clientes.",
    image: "/images/casos/comercio.jpg",
  },
  {
    title: "Ocio y Entretenimiento",
    caption: "Eventos llenos gracias a segmentación inteligente.",
    image: "/images/casos/ocio.jpg",
  },
]

export function UseCasesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-[color:var(--brand-light)]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-[color:var(--brand-primary)]">
            Casos de uso
            <div className="w-24 h-1 bg-brand-primary mx-auto mt-6" />
          </h2>
          <p className="font-inter text-lg text-[color:var(--brand-muted)] mt-4">
            Ejemplos reales de cómo transformamos negocios.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {useCases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-2xl shadow-[0_4px_12px_rgba(61,43,255,0.1)] transition-all duration-300 hover:shadow-[0_10px_24px_rgba(61,43,255,0.18)]"
            >
              <div className="relative h-64 md:h-72">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  className="object-cover brightness-[0.85] transition duration-300 group-hover:brightness-100"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-[color:var(--brand-secondary)]/50 transition duration-300 group-hover:bg-[color:var(--brand-secondary)]/40" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center text-white gap-4 pointer-events-none">
                <p className="font-roboto-mono text-sm uppercase tracking-[0.3em] text-white/70">{item.title}</p>
                <p className="font-orbitron text-2xl font-semibold">{item.caption}</p>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <Link href="/casos">
                  <Button className="pointer-events-auto rounded-full bg-[color:var(--brand-primary)] px-6 py-3 font-roboto-mono text-sm text-white transition-all duration-300 hover:bg-[color:var(--brand-secondary)]">
                    Ver caso
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <div className="mx-auto max-w-3xl rounded-3xl bg-[color:var(--brand-primary)] px-8 py-10 shadow-[0_10px_30px_rgba(61,43,255,0.25)]">
            <p className="font-orbitron text-2xl md:text-3xl text-white mb-6">
              ¿Quieres ver cómo la IA puede aplicarse a tu negocio?
            </p>
            <Link href="/casos">
              <Button className="rounded-full bg-white px-8 py-4 font-roboto-mono text-base text-[color:var(--brand-primary)] transition-all duration-300 hover:bg-[color:var(--brand-secondary)] hover:text-white">
                Conocer más casos de uso
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
