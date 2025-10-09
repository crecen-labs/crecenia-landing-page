import { forwardRef } from "react";
import { motion, MotionValue } from "framer-motion";

interface MissionSceneProps {
  leftX: MotionValue<number>;
  rightX: MotionValue<number>;
}

export const MissionScene = forwardRef<HTMLElement, MissionSceneProps>(
  ({ leftX, rightX }, ref) => (
    <motion.section
      id="mision"
      ref={ref}
      className="relative min-h-[70vh] rounded-[3rem] border border-[color:var(--brand-light)]/50 bg-white px-8 py-20 shadow-[0_30px_90px_rgba(15,23,42,0.08)] lg:px-20"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          style={{ x: leftX }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: false }}
          transition={{ duration: 0.8 }}
          className="space-y-5"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]/70">
            Nuestra misión
          </span>
          <p className="font-orbitron text-3xl leading-snug text-[color:var(--brand-primary)]">
            Diseñar experiencias inteligentes que automaticen hoy lo que las
            empresas imaginarán mañana.
          </p>
        </motion.div>
        <motion.div
          style={{ x: rightX }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: false }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-5 text-right lg:text-left"
        >
          <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-[color:var(--brand-secondary)]/70">
            Nuestra visión
          </span>
          <p className="font-orbitron text-3xl leading-snug text-[color:var(--brand-primary)]">
            Conectar talento humano y algoritmos para construir un ecosistema
            creativo, medible y escalable.
          </p>
        </motion.div>
      </div>
    </motion.section>
  ),
);

MissionScene.displayName = "MissionScene";
