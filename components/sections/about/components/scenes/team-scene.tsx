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
      className="relative overflow-hidden rounded-[3rem] border border-[color:var(--brand-light)]/60 bg-white px-8 py-20 shadow-[0_30px_120px_rgba(15,23,42,0.1)] lg:px-20"
    >
      <motion.div
        style={{ y: parallaxY }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(61,43,255,0.18),transparent_55%),radial-gradient(circle_at_70%_80%,rgba(142,79,255,0.18),transparent_55%)] opacity-80"
        aria-hidden
      />
      <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center">
        <div className="space-y-6">
          <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]">
            Nuestro equipo
          </span>
          <h4 className="font-orbitron text-4xl text-[color:var(--brand-primary)] md:text-5xl">
            Personas reales impulsando un futuro inteligente.
          </h4>
          <p className="font-inter text-lg text-slate-600">
            Estrategas, storytellers, data scientists y diseñadores trabajan
            juntos para convertir la IA en experiencias memorables para tus
            clientes.
          </p>
          <Link
            href="/sobre-nosotros#equipo"
            className="inline-flex items-center gap-3 font-roboto-mono text-xs uppercase tracking-[0.35em] text-[color:var(--brand-primary)] transition hover:text-[color:var(--brand-secondary)]"
          >
            <span>Conoce al equipo</span>
            <span aria-hidden className="text-lg">
              →
            </span>
          </Link>
        </div>
        <div className="relative h-72 overflow-hidden rounded-[2.5rem] border border-white/40 bg-[linear-gradient(135deg,rgba(61,43,255,0.12),rgba(15,23,42,0.75))]">
          <div className="absolute inset-0 bg-[url('/images/about/team-grid.png')] opacity-40 mix-blend-overlay" />
          <div className="absolute inset-10 grid grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="aspect-square rounded-full border border-white/15 bg-white/10 backdrop-blur"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  ),
);

TeamScene.displayName = "TeamScene";
