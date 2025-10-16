import { forwardRef } from "react";
import { motion, MotionValue } from "framer-motion";
import Link from "next/link";

interface TeamSceneProps {
  parallaxY: MotionValue<number>;
}

export const TeamScene = forwardRef<HTMLElement, TeamSceneProps>(
  ({ parallaxY }, ref) => (
    <motion.section
      id="equipo"
      ref={ref}
      className="relative overflow-hidden rounded-[3rem] border border-brand-light bg-brand-white px-8 py-20 shadow-md shadow-brand-light md:px-12 lg:px-20"
    >
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-white via-brand-light to-brand-accent opacity-80"
        aria-hidden
      />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
        <div className="space-y-6">
          <span className="font-roboto-mono text-xs uppercase border-b-2 border-brand-secondary tracking-[0.4em] text-brand-secondary">
            Nuestro equipo
          </span>
          <h4 className="font-orbitron text-4xl text-brand-primary md:text-5xl">
            Personas reales impulsando un futuro inteligente.
          </h4>
          <p className="font-inter text-lg text-brand-muted">
            Estrategas, storytellers, data scientists y diseñadores trabajan
            juntos para convertir la IA en experiencias memorables para tus
            clientes.
          </p>
          <Link
            href="/sobre-nosotros/equipo"
            className="inline-flex items-center gap-3 font-roboto-mono text-xs uppercase tracking-[0.35em] text-brand-primary transition hover:translate-x-1 hover:border-b hover:border-brand-primary"
          >
            <span>Conoce al equipo</span>
            <span aria-hidden className="text-lg">
              →
            </span>
          </Link>
        </div>
        <div className="relative h-72 overflow-hidden rounded-[2.5rem] border border-brand-light bg-[linear-gradient(135deg,rgba(61,43,255,0.12),rgba(15,23,42,0.75))]">
          <div className="absolute inset-0 bg-[url('/images/about/team-grid.png')] opacity-40 mix-blend-overlay" />
          <div className="absolute inset-10 grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="aspect-square rounded-full border border-white/15 bg-white/10 backdrop-blur"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
);

TeamScene.displayName = "TeamScene";
