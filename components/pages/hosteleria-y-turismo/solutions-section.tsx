"use client"

import { motion, type MotionProps } from "framer-motion"

import type { HospitalitySolution } from "@/data/use-cases/hosteleria-y-turismo"

type SolutionsSectionProps = {
  solutions: readonly HospitalitySolution[]
  motionPreset: MotionProps
}

export function SolutionsSection({ solutions, motionPreset }: SolutionsSectionProps) {
  return (
    <section className="relative bg-brand-primary text-brand-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(139,154,255,0.22),_transparent_60%)]" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-20 md:flex-row md:px-10 lg:px-16">
        <motion.div
          {...motionPreset}
          transition={{ ...motionPreset.transition, duration: 0.8 }}
          className="flex-1 space-y-4"
        >
          <h2 className="font-orbitron text-3xl font-semibold sm:text-4xl">
            Soluciones IA que se adaptan a tu equipo
          </h2>
          <p className="font-inter text-base text-brand-light/90">
            Diseñamos jornadas automatizadas que conviven con tu personal para aumentar ocupación,
            reputación y rentabilidad.
          </p>
        </motion.div>

        <ul className="grid flex-1 gap-4 sm:grid-cols-2">
          {solutions.map((solution, index) => (
            <motion.li
              key={solution.title}
              {...motionPreset}
              transition={{ ...motionPreset.transition, delay: index * 0.08 }}
              className="group flex flex-col gap-3 rounded-2xl border border-brand-light/20 bg-white/10 p-5 shadow-lg backdrop-blur transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/20 text-brand-light shadow-md transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-brand-secondary group-hover:to-brand-accent">
                <solution.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-orbitron text-lg font-semibold text-brand-white">
                  {solution.title}
                </h3>
                <p className="font-inter text-sm text-brand-accent/90">{solution.description}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
