"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";

import { fadeInUpInView } from "@/components/animations/presets";
interface UseCasesHeaderProps {
  titleOpacity: MotionValue<number>;
  titleY: MotionValue<number>;
}

export function UseCasesHeader({ titleOpacity, titleY }: UseCasesHeaderProps) {
  return (
    <motion.div
      style={{ opacity: titleOpacity, y: titleY }}
      className="sticky top-[18vh] mx-auto max-w-3xl text-center"
    >
      <motion.span
        {...fadeInUpInView({ distance: 16, duration: 0.6 })}
        className="inline-flex items-center justify-center rounded-full border-2 border-brand-secondary bg-brand-light px-4 py-1 font-roboto-mono text-xs uppercase tracking-[0.3em] text-brand-muted"
      >
        Casos de uso
      </motion.span>
      <motion.h2
        {...fadeInUpInView({ distance: 18, duration: 0.6, delay: 0.1 })}
        className="mt-6 font-orbitron text-4xl font-semibold text-[color:var(--brand-primary)] md:text-6xl"
      >
        La IA en acción
      </motion.h2>
      <div className="mx-auto mt-6 h-1 w-32 bg-brand-primary" />
      <motion.p
        {...fadeInUpInView({ distance: 18, duration: 0.6, delay: 0.2 })}
        className="mt-6 font-inter text-lg text-[color:var(--brand-muted)] md:text-xl"
      >
        Exploramos industrias clave con soluciones inteligentes que elevan la experiencia,
        automatizan procesos y detectan oportunidades en tiempo real.
      </motion.p>
    </motion.div>
  );
}
