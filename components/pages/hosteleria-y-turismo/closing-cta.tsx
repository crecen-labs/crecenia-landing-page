"use client"

import Link from "next/link"
import { motion, type MotionProps } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"

type ClosingCTAProps = {
  motionPreset: MotionProps
}

export function ClosingCTA({ motionPreset }: ClosingCTAProps) {
  return (
    <section className="bg-brand-light pb-24">
      <motion.div
        {...motionPreset}
        transition={{ ...motionPreset.transition, duration: 0.8 }}
        className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-[32px] border border-brand-light bg-brand-white px-8 py-14 text-center shadow-md shadow-brand-light backdrop-blur"
      >
        <h2 className="font-orbitron text-3xl font-semibold text-brand-primary sm:text-4xl">
          ¿Listo para automatizar tu alojamiento?
        </h2>
        <p className="font-inter max-w-2xl text-base text-brand-muted sm:text-lg">
          Analizamos tu operativa, conectamos herramientas y lanzamos automatizaciones en pocas
          semanas. Descubre cómo la IA impulsa tu negocio turístico.
        </p>
        <Link
          href="/solicitar-demo"
          className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-brand-primary px-10 py-4 text-base font-semibold text-brand-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/50 active:translate-y-0 active:scale-95"
        >
          Solicitar demo gratuita
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </motion.div>
    </section>
  )
}
