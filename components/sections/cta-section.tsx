"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Instagram, Linkedin, Twitter } from "lucide-react";

export function CTASection() {
  return (
    <>
      <section
        id="cta-section"
        className="relative overflow-hidden bg-brand-primary py-32"
      >
        <div className="absolute left-12 top-12 h-24 w-24 opacity-10">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </div>
        <div className="absolute bottom-12 right-12 h-32 w-32 opacity-10">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            <rect
              x="10"
              y="10"
              width="80"
              height="80"
              fill="none"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-orbitron text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            Lleva tu negocio al siguiente nivel con inteligencia artificial
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-12"
          >
            <Button
              asChild
              className="rounded-full bg-white px-12 py-7 font-inter text-lg font-semibold text-brand-primary shadow-[0_28px_60px_rgba(15,23,42,0.25)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_35px_75px_rgba(15,23,42,0.28)]"
            >
              <Link href="/solicitar-demo">Solicita tu demo</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section id="contacto" className="bg-white py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl text-center"
          >
            <h3 className="mt-6 font-orbitron text-4xl md:text-6xl font-bold text-brand-primary mb-6">
              ¿Hablamos?
            </h3>
            <div className="w-32 h-1 bg-brand-primary mx-auto mb-6" />
            <p className="font-inter text-lg text-brand-secondary max-w-2xl mx-auto leading-relaxed mt-4">
              Cuéntanos tu proyecto o suscríbete para conocer nuestras novedades
              sobre automatización e inteligencia artificial.
            </p>
          </motion.div>

          <div className="mx-auto mt-16 flex max-w-4xl flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative rounded-[2.5rem] border border-slate-100 bg-white/95 p-10 shadow-[0_35px_90px_rgba(15,23,42,0.08)] backdrop-blur"
            >
              <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--brand-secondary)]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <form className="grid gap-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-2 text-left">
                    <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/50">
                      Nombre
                    </span>
                    <input
                      type="text"
                      placeholder="Tu nombre completo"
                      className="rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_3px_rgba(125,85,255,0.12)] focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-left">
                    <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/50">
                      Correo electrónico
                    </span>
                    <input
                      type="email"
                      placeholder="nombre@empresa.com"
                      className="rounded-2xl border border-slate-200 bg-white/70 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_3px_rgba(125,85,255,0.12)] focus:outline-none"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-left">
                  <span className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-primary/50">
                    Mensaje
                  </span>
                  <textarea
                    rows={5}
                    placeholder="Comparte en qué etapa se encuentra tu proyecto o qué te gustaría automatizar."
                    className="rounded-3xl border border-slate-200 bg-white/70 px-5 py-4 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_3px_rgba(125,85,255,0.12)] focus:outline-none"
                  />
                </label>

                <Button
                  type="submit"
                  className="group/button relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-[color:var(--brand-primary)] px-8 py-4 font-roboto-mono text-xs uppercase tracking-[0.35em] text-white shadow-[0_22px_50px_rgba(61,43,255,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_64px_rgba(61,43,255,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--brand-secondary)]"
                >
                  <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/button:opacity-100 bg-[radial-gradient(circle_at_center,rgba(125,85,255,0.15),transparent_60%)]" />
                  <span>Enviar mensaje</span>
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-[2rem] border border-slate-100 bg-white/90 px-8 py-8 shadow-[0_26px_70px_rgba(15,23,42,0.06)]"
            >
              <p className="font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-secondary">
                Suscríbete a nuestras novedades
              </p>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row">
                <input
                  type="email"
                  placeholder="tu@correo.com"
                  className="w-full rounded-full border border-slate-200 bg-white/70 px-5 py-3 font-inter text-sm text-brand-primary/80 transition focus:border-[color:var(--brand-secondary)] focus:shadow-[0_0_0_2px_rgba(125,85,255,0.15)] focus:outline-none"
                />
                <Button
                  type="button"
                  className="group/subscription relative inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-roboto-mono text-xs uppercase tracking-[0.3em] text-[color:var(--brand-primary)] shadow-[0_16px_32px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[color:var(--brand-secondary)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[color:var(--brand-secondary)]"
                >
                  <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover/subscription:opacity-100 bg-[radial-gradient(circle_at_center,rgba(125,85,255,0.28),transparent_65%)]" />
                  <span>Suscribirme</span>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-[2rem] border border-slate-100 bg-white/85 px-8 py-8 text-center shadow-[0_24px_60px_rgba(15,23,42,0.05)]"
            >
              <div className="flex items-center justify-center gap-6">
                <motion.a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-slate-200 bg-white/80 p-3 text-slate-400 transition hover:border-[color:var(--brand-secondary)] hover:text-[color:var(--brand-secondary)]"
                >
                  <Linkedin className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-slate-200 bg-white/80 p-3 text-slate-400 transition hover:border-[color:var(--brand-secondary)] hover:text-[color:var(--brand-secondary)]"
                >
                  <Instagram className="h-5 w-5" />
                </motion.a>
                <motion.a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="rounded-full border border-slate-200 bg-white/80 p-3 text-slate-400 transition hover:border-[color:var(--brand-secondary)] hover:text-[color:var(--brand-secondary)]"
                >
                  <Twitter className="h-5 w-5" />
                </motion.a>
              </div>
              <div className="mt-6 space-y-1 font-inter text-sm text-brand-primary/60">
                <a
                  href="mailto:crecenia.agencia@gmail.com"
                  className="block text-base text-brand-primary transition hover:text-[color:var(--brand-secondary)]"
                >
                  crecenia.agencia@gmail.com
                </a>
                <p className="text-xs uppercase tracking-[0.35em] text-brand-secondary">
                  Lunes a Viernes · 9:00 – 18:00
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
