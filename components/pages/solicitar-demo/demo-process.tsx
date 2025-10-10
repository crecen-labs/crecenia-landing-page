"use client";

import { motion } from "framer-motion";

import { demoSteps } from "@/data/demo/demo-highlights";

export function DemoProcess() {
  return (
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
        {demoSteps.map((step, index) => (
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
            <p className="mt-3 font-inter text-sm text-brand-primary/70">{step.description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
