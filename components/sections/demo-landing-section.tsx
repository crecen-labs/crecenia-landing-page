"use client"

import { useCallback } from "react"
import { motion } from "framer-motion"
import {
  BrainCircuit,
  Bot,
  ClipboardCheck,
  LineChart,
  Sparkle,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = [
  {
    icon: ClipboardCheck,
    title: "Mini auditoría de procesos",
    description:
      "Identificamos en minutos dónde la IA puede ahorrarte más tiempo y recursos.",
  },
  {
    icon: Bot,
    title: "Chatbot de prueba",
    description:
      "Interactúa con un asistente diseñado para tu negocio y comprueba su potencial.",
  },
  {
    icon: BrainCircuit,
    title: "Automatización guiada",
    description:
      "Te mostramos un flujo automatizado adaptado a tu operación diaria.",
  },
  {
    icon: LineChart,
    title: "Informe de recomendaciones",
    description:
      "Recibe un plan sencillo con los próximos pasos para escalar con IA.",
  },
]

const steps = [
  {
    title: "Solicitas tu demo",
    description:
      "Déjanos tus datos y un objetivo. En menos de 24 horas coordinamos contigo.",
  },
  {
    title: "Analizamos tu caso",
    description:
      "Revisamos tus procesos actuales y preparamos ejemplos reales para tu sector.",
  },
  {
    title: "Te mostramos resultados",
    description:
      "Nos reunimos, probamos la demo y te entregamos un roadmap accionable.",
  },
]

export function DemoLandingSection() {
  const scrollToForm = useCallback(() => {
    const form = document.getElementById("demo-form")
    form?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <section
      id="demo-landing"
      className="relative overflow-hidden bg-white py-24 sm:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,rgba(61,43,255,0.12),transparent_55%)]" />
      <div className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(107,78,255,0.18),transparent_65%)] blur-2xl" />
      <div className="absolute -left-16 bottom-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(143,114,255,0.16),transparent_70%)] blur-3xl" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_minmax(0,1fr)] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/10 bg-brand-primary/5 px-4 py-2 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary">
              Demo gratuita
              <Sparkle className="h-3.5 w-3.5 text-brand-secondary" />
            </span>
            <h2 className="font-orbitron text-4xl font-bold leading-tight text-brand-primary md:text-5xl">
              Empieza gratis. Descubre cómo la IA puede hacer crecer tu negocio.
            </h2>
            <p className="font-inter text-lg text-brand-primary/80 md:text-xl">
              Diseñamos una experiencia a medida para que pruebes, sin compromiso,
              cómo automatizamos tu primer proceso y generamos valor tangible desde
              el día uno.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button
                onClick={scrollToForm}
                size="lg"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-primary px-8 py-6 font-inter text-base font-semibold text-white shadow-[0_24px_48px_rgba(61,43,255,0.24)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative">Solicitar tu demo gratuita</span>
              </Button>
              <p className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                Sin costo inicial - Respuesta en menos de 24 h
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-primary/30 via-brand-secondary/20 to-brand-accent/30 blur-lg" />
            <div className="relative rounded-[2.5rem] border border-white/60 bg-white/80 p-8 shadow-[0_32px_80px_rgba(61,43,255,0.18)] backdrop-blur">
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/10">
                  <Bot className="h-5 w-5 text-brand-primary" />
                </span>
                <div>
                  <p className="font-inter text-sm font-semibold text-brand-primary">
                    Escenario automatizado
                  </p>
                  <p className="font-inter text-xs text-brand-primary/60">
                    Adaptado a tu sector
                  </p>
                </div>
              </div>
              <ul className="space-y-4 font-inter text-sm text-brand-primary/70">
                <li className="flex items-start gap-3 rounded-2xl border border-brand-primary/10 bg-white/70 p-4 shadow-sm transition hover:border-brand-secondary/40 hover:shadow-lg">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-secondary" />
                  Escucha automática de tus canales digitales.
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-brand-primary/10 bg-white/70 p-4 shadow-sm transition hover:border-brand-secondary/40 hover:shadow-lg">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-secondary" />
                  Respuestas personalizadas con el tono de tu marca.
                </li>
                <li className="flex items-start gap-3 rounded-2xl border border-brand-primary/10 bg-white/70 p-4 shadow-sm transition hover:border-brand-secondary/40 hover:shadow-lg">
                  <span className="mt-1 h-2 w-2 rounded-full bg-brand-secondary" />
                  Reporte de oportunidades listo para presentar al equipo.
                </li>
              </ul>
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-brand-primary/20 via-brand-secondary/20 to-brand-accent/20 p-5">
                <p className="font-inter text-sm text-brand-primary/70">
                  "Me sorprendió ver la demo configurada con nuestros datos. Salí
                  con un plan claro y tareas concretas para mi equipo."
                </p>
                <p className="mt-3 font-roboto-mono text-xs uppercase tracking-[0.35em] text-brand-primary/60">
                  Directora de operaciones · Retail
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
            Qué incluye tu demo gratuita
          </h3>
          <p className="mt-3 max-w-2xl font-inter text-base text-brand-primary/70">
            Resumimos la experiencia en puntos accionables para que puedas
            compartirla con tu equipo y decidir los siguientes pasos con claridad.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-3xl border border-brand-primary/10 bg-white/80 p-6 shadow-[0_20px_45px_rgba(61,43,255,0.08)] transition-all"
                >
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-brand-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary transition group-hover:bg-brand-primary/15">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h4 className="font-inter text-lg font-semibold text-brand-primary">
                        {item.title}
                      </h4>
                      <p className="mt-2 font-inter text-sm text-brand-primary/70">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-[2.5rem] border border-brand-primary/10 bg-brand-primary/5 p-10"
        >
          <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
            Cómo funciona
          </h3>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative flex h-full flex-col rounded-3xl border border-brand-primary/10 bg-white/80 p-6 shadow-[0_18px_40px_rgba(61,43,255,0.08)]"
              >
                <span className="absolute -top-4 left-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary font-orbitron text-lg font-bold text-white shadow-lg">
                  {index + 1}
                </span>
                <h4 className="mt-6 font-inter text-lg font-semibold text-brand-primary">
                  {step.title}
                </h4>
                <p className="mt-3 font-inter text-sm text-brand-primary/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-[2.5rem] border border-brand-primary/10 bg-gradient-to-br from-brand-primary/10 via-white to-brand-secondary/10 px-10 py-12 text-center shadow-[0_28px_60px_rgba(61,43,255,0.1)]"
        >
          <p className="font-orbitron text-2xl font-semibold text-brand-primary md:text-3xl">
            "Más de 30 empresas ya probaron nuestra demo y automatizaron su primer
            proceso con IA."
          </p>
          <footer className="mt-4 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
            Casos reales - Sectores retail, servicios y B2B
          </footer>
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20 rounded-[2.5rem] border border-brand-primary/10 bg-white/90 p-10 shadow-[0_32px_70px_rgba(61,43,255,0.12)] backdrop-blur"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
              Completa el formulario y agenda tu demo gratuita
            </h3>
            <p className="mt-4 font-inter text-base text-brand-primary/70">
              Te contactaremos para definir fecha, canal y objetivo. Respetamos la
              privacidad de tu información y solo la usaremos para esta demo.
            </p>
          </div>

          <form
            id="demo-form"
            className="mx-auto mt-10 grid max-w-3xl gap-6 text-left"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                  Nombre
                </span>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                  Empresa
                </span>
                <input
                  type="text"
                  placeholder="Nombre de tu empresa"
                  className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
                />
              </label>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                  Correo
                </span>
                <input
                  type="email"
                  placeholder="nombre@empresa.com"
                  className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                  Sector
                </span>
                <input
                  type="text"
                  placeholder="Ej. retail, servicios, tecnología"
                  className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
                />
              </label>
            </div>
            <label className="flex flex-col gap-2">
              <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/60">
                Mensaje
              </span>
              <textarea
                rows={4}
                placeholder="Cuéntanos qué te gustaría automatizar o medir con IA."
                className="rounded-2xl border border-brand-primary/20 bg-white/80 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-brand-secondary focus:shadow-[0_0_0_3px_rgba(107,78,255,0.18)] focus:outline-none"
              />
            </label>

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-inter text-xs text-brand-primary/60">
                Nos comprometemos a responderte en menos de 24 horas hábiles.
              </p>
              <Button
                type="submit"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-brand-primary px-8 py-4 font-inter text-sm font-semibold text-white shadow-[0_22px_44px_rgba(61,43,255,0.2)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative">Recibir mi demo gratuita</span>
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
