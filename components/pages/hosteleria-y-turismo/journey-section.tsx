"use client"

import { motion, type MotionProps } from "framer-motion"

type JourneySectionProps = {
  motionPreset: MotionProps
}

export function JourneySection({ motionPreset }: JourneySectionProps) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 md:px-10 lg:px-16">
      <motion.div
        {...motionPreset}
        transition={{ ...motionPreset.transition, duration: 0.8 }}
        className="grid gap-10 rounded-[32px] border border-brand-light bg-brand-white p-10 shadow-md shadow-brand-light backdrop-blur md:grid-cols-[1.1fr,0.9fr]"
      >
        <div className="space-y-5">
          <h2 className="font-orbitron text-2xl font-semibold text-brand-primary sm:text-3xl">
            De la primera consulta al check-out, todo conectado
          </h2>
          <p className="font-inter">
            Cubrimos captación, reserva, pre-estancia, upselling y fidelización con datos unificados para
            que tomes decisiones en tiempo real.
          </p>
          <ul className="space-y-3 text-sm text-brand-muted">
            <li className="font-inter flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-primary" />
              Integración con PMS, CRM y herramientas de marketing para evitar duplicidades.
            </li>
            <li className="font-inter flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-primary" />
              Paneles claros para medir ocupación, satisfacción y rentabilidad en segundos.
            </li>
            <li className="font-inter flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-brand-primary" />
              Automatizaciones supervisadas por personas, manteniendo el tono de tu marca.
            </li>
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="rounded-3xl border border-brand-light bg-brand-light p-8 shadow-inner"
        >
          <h3 className="font-orbitron text-xl font-semibold text-brand-primary">Qué conseguimos</h3>
          <ul className="mt-4 space-y-4 text-sm text-brand-muted">
            <li className="font-inter">
              <span className="font-roboto-mono text-brand-primary">+25% de respuestas</span> en la
              primera hora gracias a asistentes multicanal.
            </li>
            <li className="font-inter">
              <span className="font-roboto-mono text-brand-primary">Check-in fluido</span> con
              recordatorios automatizados y validaciones previas.
            </li>
            <li className="font-inter">
              <span className="font-roboto-mono text-brand-primary">Fidelización activa</span> con
              campañas segmentadas por temporada y perfil de huésped.
            </li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  )
}
