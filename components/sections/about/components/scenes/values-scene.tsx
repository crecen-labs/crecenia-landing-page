import { forwardRef } from "react";
import { motion, MotionValue } from "framer-motion";
import type { ValueItem } from "@/types/about/value-item";

interface ValuesSceneProps {
  values: readonly ValueItem[];
  floatY: MotionValue<number>;
}

export const ValuesScene = forwardRef<HTMLElement, ValuesSceneProps>(
  ({ values, floatY }, ref) => (
    <motion.section
      id="valores"
      ref={ref}
      className="relative min-h-[70vh] overflow-hidden rounded-[3rem] border border-[color:var(--brand-light)]/50 bg-white px-8 py-20 shadow-[0_30px_90px_rgba(15,23,42,0.08)] lg:px-16"
    >
      <motion.div
        style={{ y: floatY }}
        className="absolute inset-x-10 top-1/2 h-[60%] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(61,43,255,0.08),transparent_70%)] blur-2xl"
        aria-hidden
      />
      <div className="relative z-10 space-y-10">
        <div className="flex flex-col items-start gap-4 text-left lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]">
              Nuestros valores
            </span>
            <h4 className="mt-4 max-w-xl font-orbitron text-3xl text-[color:var(--brand-primary)]">
              Cuatro principios que guían cada estrategia de Crecen IA.
            </h4>
          </div>
          <p className="max-w-xl font-inter text-base text-slate-500">
            Construimos relaciones duraderas combinando visión estratégica,
            ética de datos y creatividad aplicada.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {values.map((value, index) => (
            <ValueCard key={value.title} value={value} delay={index * 0.08} />
          ))}
        </div>
      </div>
    </motion.section>
  ),
);

ValuesScene.displayName = "ValuesScene";

interface ValueCardProps {
  value: ValueItem;
  delay: number;
}

function ValueCard({ value, delay }: ValueCardProps) {
  const Icon = value.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.6, delay }}
      className="group relative overflow-hidden rounded-3xl border border-[color:var(--brand-light)]/60 bg-white/90 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-white via-white/70 to-[color:var(--brand-secondary)]/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--brand-secondary)]/10 text-[color:var(--brand-secondary)]">
        <Icon className="h-5 w-5" />
      </div>
      <h5 className="font-orbitron text-xl text-[color:var(--brand-primary)]">
        {value.title}
      </h5>
      <p className="mt-3 font-inter text-sm text-slate-500">
        {value.description}
      </p>
    </motion.article>
  );
}
