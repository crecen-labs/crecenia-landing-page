"use client";

import { motion, type MotionProps } from "framer-motion";

import { cn } from "@/utils/helpers";
import type { RealEstateJourneyCopy } from "@/data/use-cases/inmobiliaria-y-construccion";

type JourneySectionProps = {
  copy: RealEstateJourneyCopy;
  motionPreset: MotionProps;
};

export function JourneySection({ copy, motionPreset }: JourneySectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-primary">
      <div
        className="pointer-events-none absolute inset-x-0 -top-32 h-72 bg-gradient-to-b from-brand-primary/25 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <motion.div
        {...motionPreset}
        transition={{ ...motionPreset.transition, duration: 0.8 }}
        className="relative mx-auto max-w-6xl px-6 py-24 md:px-12 lg:px-16"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mt-6 font-orbitron text-3xl font-semibold text-brand-light sm:text-4xl md:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-4 font-inter text-base leading-relaxed text-brand-muted md:text-lg">
            {copy.description}
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.4fr,1fr]">
          <div className="relative rounded-[32px] border border-brand-light bg-brand-light p-10 shadow-sm shadow-brand-light backdrop-blur-lg">
            <div
              className="pointer-events-none absolute inset-x-6 top-12 h-[calc(100%-6rem)] border-l border-dashed border-brand-primary"
              aria-hidden="true"
            />
            <ul className="space-y-8">
              {copy.stages.map((stage, index) => {
                const stepNumber = String(index + 1).padStart(2, "0");
                const isLast = index === copy.stages.length - 1;
                const isEven = index % 2 === 0;

                return (
                  <li
                    key={stage.title}
                    className={cn(
                      "relative grid gap-6 rounded-[28px] border p-6 shadow-md transition-all duration-300 hover:-translate-y-1 sm:grid-cols-[auto,1fr]",
                      isEven
                        ? "border-brand-primary bg-brand-primary text-brand-light shadow-sm shadow-brand-primary hover:shadow-md hover:shadow-brand-primary"
                        : "border-brand-muted bg-brand-light text-brand-primary shadow-sm shadow-brand-muted hover:shadow-md hover:shadow-brand-muted"
                    )}
                  >
                    <div className="relative flex flex-col items-center">
                      <span
                        className={cn(
                          "flex h-12 w-12 items-center justify-center rounded-2xl font-orbitron text-lg font-semibold shadow-lg",
                          isEven
                            ? "bg-brand-light text-brand-primary shadow-sm shadow-brand-light"
                            : "bg-brand-primary text-brand-light shadow-sm shadow-brand-primary"
                        )}
                      >
                        {stepNumber}
                      </span>
                      {!isLast && (
                        <span
                          className={cn(
                            "absolute bottom-[-2.5rem] top-12 w-px bg-gradient-to-b",
                            isEven
                              ? "from-brand-light to-transparent"
                              : "from-brand-primary to-transparent"
                          )}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="space-y-3">
                      <p
                        className={cn(
                          "font-orbitron text-lg font-semibold",
                          isEven ? "text-brand-light" : "text-brand-primary"
                        )}
                      >
                        {stage.title}
                      </p>
                      <p
                        className={cn(
                          "font-inter text-sm leading-relaxed",
                          isEven ? "text-brand-light/80" : "text-brand-muted"
                        )}
                      >
                        {stage.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="relative overflow-hidden rounded-[30px] border border-brand-secondary/30 bg-gradient-to-br from-brand-accent to-brand-primary p-8 text-brand-light shadow-sm shadow-brand-light">
              <div
                className="pointer-events-none absolute -top-10 right-0 h-40 w-40 rounded-full bg-white/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative space-y-4">
                <span className="inline-flex items-center rounded-full bg-brand-white px-4 py-1 font-roboto-mono text-[0.65rem] uppercase tracking-[0.32em] text-brand-secondary">
                  Resultados clave
                </span>
                <h3 className="font-orbitron text-2xl font-semibold text-brand-white">
                  Lo que conseguimos
                </h3>
                <p className="font-inter text-sm text-brand-light">
                  Indicadores que respaldan la transformacion en cada fase.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              {copy.outcomes.map((outcome) => (
                <div
                  key={outcome.description}
                  className="rounded-2xl border border-brand-light bg-brand-white p-6 shadow-sm shadow-brand-light transition-transform duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-brand-light"
                >
                  <p className="font-orbitron text-3xl font-semibold text-brand-primary">
                    {outcome.label}
                  </p>
                  <p className="font-roboto-mono mt-3 text-[0.7rem] uppercase tracking-[0.3em] text-brand-muted">
                    {outcome.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
