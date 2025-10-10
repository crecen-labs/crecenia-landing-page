"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Bot, Sparkle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { demoScenarioPoints } from "@/data/demo/demo-scenario-points";

export function DemoHero() {
  const scrollToForm = useCallback(() => {
    const form = document.getElementById("demo-form");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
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
        <h1 className="font-orbitron text-4xl font-bold leading-tight text-brand-primary md:text-5xl">
          Empieza gratis. Descubre cómo la IA puede hacer crecer tu negocio.
        </h1>
        <p className="font-inter text-lg text-brand-primary/80 md:text-xl">
          Diseñamos una experiencia a medida para que pruebes, sin compromiso, cómo automatizamos tu
          primer proceso y generamos valor tangible desde el día uno.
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
              <p className="font-inter text-xs text-brand-primary/60">Adaptado a tu sector</p>
            </div>
          </div>
          <ul className="space-y-4 font-inter text-sm text-brand-primary/70">
            {demoScenarioPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-2xl border border-brand-primary/10 bg-white/70 p-4 shadow-sm transition hover:border-brand-secondary/40 hover:shadow-lg"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-brand-secondary" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-brand-primary/20 via-brand-secondary/20 to-brand-accent/20 p-5">
            <p className="font-inter text-sm text-brand-primary/70">
              "Me sorprendió ver la demo configurada con nuestros datos. Salí con un plan claro y
              tareas concretas para mi equipo."
            </p>
            <p className="mt-3 font-roboto-mono text-xs uppercase tracking-[0.35em] text-brand-primary/60">
              Directora de operaciones · Retail
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
