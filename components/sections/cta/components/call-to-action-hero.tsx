import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

export function CallToActionHero() {
  return (
    <section
      id="cta-section"
      className="relative overflow-hidden bg-brand-primary py-32"
    >
      <HeroShapes />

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
            size="lg"
            className="rounded-full bg-white px-12 py-7 font-inter text-lg font-semibold text-brand-primary transition-all duration-300 hover:-translate-y-1 hover:bg-brand-accent hover:text-white focus:outline-none focus:ring-4 focus:ring-brand-accent/30"
          >
            <Link href="/solicitar-demo">Solicita tu demo</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function HeroShapes() {
  return (
    <>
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
    </>
  );
}
