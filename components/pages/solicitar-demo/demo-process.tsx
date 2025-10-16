"use client";

import { motion } from "framer-motion";

import { GlassPanel } from "@/components/ui/glass-panel";
import { demoSteps } from "@/data/demo/demo-steps";

export function DemoProcess() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="mt-20"
    >
      <GlassPanel className="px-8 py-10">
        <h3 className="font-orbitron text-3xl font-semibold text-brand-primary md:text-4xl">
          Cómo funciona
        </h3>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {demoSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              className="relative flex h-full flex-col rounded-3xl border border-brand-primary bg-brand-white p-6 shadow-sm shadow-brand-primary transition-all hover:shadow-md hover:shadow-brand-primary"
            >
              <span className="absolute -top-4 left-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary font-orbitron text-lg font-bold text-white">
                {index + 1}
              </span>
              <h4 className="mt-6 font-inter text-lg font-semibold text-brand-primary">
                {step.title}
              </h4>
              <p className="mt-3 font-inter text-sm text-brand-muted">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </GlassPanel>
    </motion.div>
  );
}
