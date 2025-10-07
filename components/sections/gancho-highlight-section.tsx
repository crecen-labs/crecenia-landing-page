"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BrainCircuit } from "lucide-react"

export function GanchoHighlightSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-brand-primary" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="mx-auto max-w-5xl bg-white/95 border border-white/40 backdrop-blur-lg shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 px-8 py-12 lg:px-14">
              <div className="flex items-start gap-6 max-w-2xl text-center lg:text-left">
                <div className="hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
                  <BrainCircuit className="h-9 w-9" />
                </div>

                <div>
                  <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-brand-primary mb-4">
                    Diagnóstico gratuito de automatización
                  </h2>
                  <p className="font-inter text-lg text-brand-secondary leading-relaxed mb-4">
                    Analizamos tu negocio y en 48 horas te mostramos qué procesos puedes automatizar para ahorrar tiempo,
                    mejorar la atención y activar nuevas oportunidades de venta.
                  </p>
                  <p className="font-inter text-base text-brand-muted leading-relaxed">
                    Sin compromisos ni tecnicismos: recibes un informe claro con los próximos pasos recomendados para tu
                    negocio en Canarias.
                  </p>
                </div>
              </div>

              <div className="w-full max-w-sm">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-brand-primary rounded-3xl border border-white/20 p-8 text-center shadow-lg"
                >
                  <p className="font-roboto-mono text-sm uppercase tracking-[0.2em] text-white/70 mb-3">
                    ¿Listo para probar?
                  </p>
                  <p className="font-inter text-base text-white/85 mb-6">
                    Agenda tu diagnóstico y descubre oportunidades reales de IA adaptadas a tu sector.
                  </p>
                  <Link href="/#contacto">
                    <Button className="w-full rounded-full bg-white text-brand-primary font-orbitron text-base px-8 py-6 transition-transform duration-300 hover:scale-105 hover:bg-brand-light">
                      Quiero mi diagnóstico IA
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
