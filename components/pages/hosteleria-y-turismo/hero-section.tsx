"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type MotionProps } from "framer-motion";
import { MessageSquare, Quote, Sparkles } from "lucide-react";

import type { HospitalityHighlight } from "@/data/use-cases/hosteleria-y-turismo";

type HeroSectionProps = {
  highlights: readonly HospitalityHighlight[];
  motionPreset: MotionProps;
};

export function HeroSection({ highlights, motionPreset }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden mt-3">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(107,122,255,0.18),_transparent_55%)]" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.05fr,0.95fr] md:px-10 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={{ ...motionPreset.transition, duration: 0.9 }}
          className="flex flex-col gap-6"
        >
          <span className="font-roboto-mono inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs uppercase tracking-[0.28em] text-brand-muted shadow-sm">
            Casos de uso · Hostelería y Turismo
          </span>

          <h1 className="font-orbitron text-3xl font-semibold leading-tight text-brand-primary sm:text-4xl lg:text-5xl">
            Hostelería y Turismo inteligente con IA
          </h1>

          <p className="font-inter max-w-2xl text-base leading-relaxed sm:text-lg">
            Hoteles, cafeterías y alojamientos turísticos invierten horas
            gestionando reservas, mensajes y reseñas. Automatizamos esos
            procesos para que tu equipo se concentre en ofrecer experiencias
            memorables sin perder el toque humano.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <motion.div
                key={highlight.metric}
                {...motionPreset}
                transition={{ ...motionPreset.transition, delay: 0.15 }}
                className="rounded-3xl border border-brand-secondary/30 bg-white/90 p-6 shadow-sm backdrop-blur"
              >
                <p className="font-roboto-mono text-xs uppercase tracking-wide text-brand-muted">
                  {highlight.label}
                </p>
                <p className="font-orbitron mt-2 text-3xl font-semibold text-brand-primary sm:text-4xl">
                  {highlight.metric}
                </p>
                <p className="font-inter text-sm text-brand-muted">
                  {highlight.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            {...motionPreset}
            transition={{ ...motionPreset.transition, delay: 0.2 }}
            className="flex items-start gap-3 rounded-3xl border border-brand-primary/20 bg-brand-white/95 p-6 shadow-md"
          >
            <Quote
              className="mt-1 h-6 w-6 text-brand-secondary"
              aria-hidden="true"
            />
            <div>
              <p className="font-orbitron text-lg font-medium text-brand-primary">
                “Automatizar nos permitió atender más clientes sin perder el
                toque humano.”
              </p>
              <span className="font-roboto-mono mt-2 block text-xs uppercase text-brand-muted">
                Dirección general · Boutique Hotel en Tenerife
              </span>
            </div>
          </motion.blockquote>

          <motion.div
            {...motionPreset}
            transition={{ ...motionPreset.transition, delay: 0.25 }}
          >
            <Link
              href="/solicitar-demo"
              className="font-roboto-mono inline-flex items-center gap-3 rounded-full bg-brand-primary px-8 py-4 text-base font-semibold text-brand-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-secondary focus:outline-none focus:ring-4 focus:ring-brand-primary/50 active:translate-y-0 active:scale-95"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              Solicitar demo gratuita
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-[440px]">
            <div className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-primary/25 via-brand-secondary/25 to-brand-accent/25 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-brand-secondary/30 bg-brand-primary text-brand-white shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_65%)]" />

              <Image
                src="/images/use-cases/hosteleria.jpg"
                alt="Recepcionista gestionando reservas con IA"
                width={920}
                height={1120}
                className="h-full w-full object-cover opacity-90 mix-blend-luminosity"
                priority
              />

              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#2a1bcc]/85 via-[#2a1bcc]/40 to-transparent p-8">
                <p className="font-roboto-mono text-sm font-medium uppercase tracking-[0.3em] text-brand-light/80">
                  Canarias · Hoteles · Restauración
                </p>
                <p className="font-orbitron mt-4 text-2xl font-semibold">
                  Más reservas confirmadas, menos tareas repetitivas
                </p>
                <p className="font-inter mt-3 text-sm text-brand-light/90">
                  Integramos PMS, motores de reserva y canales de atención.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
