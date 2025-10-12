import { forwardRef } from "react";
import { motion, MotionValue } from "framer-motion";
import { tr } from "framer-motion/client";

interface MissionSceneProps {
  leftX: MotionValue<number>;
  rightX: MotionValue<number>;
}

export const MissionScene = forwardRef<HTMLElement, MissionSceneProps>(
  ({ leftX, rightX }, ref) => (
    <motion.section
      id="mision"
      ref={ref}
      className="relative min-h-[70vh] rounded-[3rem] border border-brand-accent shadow-md shadow-brand-primary bg-white px-8 py-20 lg:px-20"
    >
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div
          style={{ x: leftX }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-5"
        >
          <span className="font-roboto-mono text-xs border-b-2 border-brand-primary uppercase tracking-[0.4em] text-brand-secondary">
            Nuestra misión
          </span>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.6, once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-5 text-right lg:text-left bg-brand-primary p-5 rounded-2xl"
          >
          <p className="font-orbitron text-3xl leading-snug text-brand-white">
            Diseñar experiencias inteligentes que automaticen hoy lo que las
            empresas imaginarán mañana.
          </p>
          </motion.div>
        </motion.div>
        <motion.div
          style={{ x: rightX }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-5 text-right lg:text-left"
        >
          <span className="font-roboto-mono text-xs border-b-2 border-brand-secondary uppercase tracking-[0.4em] text-brand-primary">
            Nuestra visión
          </span>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.6, once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-5 bg-brand-secondary p-5 rounded-2xl"
          >
          <p className="font-orbitron text-3xl leading-snug text-brand-white">
            Conectar talento humano y algoritmos para construir un ecosistema
            creativo, medible y escalable.
          </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  ),
);

MissionScene.displayName = "MissionScene";
