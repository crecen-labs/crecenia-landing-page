import { forwardRef } from "react";
import { motion, MotionValue } from "framer-motion";
import Image from "next/image";

interface HistorySceneProps {
  imageX: MotionValue<number>;
}

export const HistoryScene = forwardRef<HTMLElement, HistorySceneProps>(
  ({ imageX }, ref) => (
    <motion.section
      id="historia"
      ref={ref}
      className="relative min-h-[80vh] overflow-hidden rounded-[3rem] border border-brand-light shadow-md shadow-brand-light bg-white px-8 py-20 md:px-12 lg:px-16"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ amount: 0.6, once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="font-roboto-mono text-xs border-b-2 border-brand-secondary uppercase tracking-[0.4em] text-brand-secondary">
            Nuestra Historia
          </span>
          <h3 className="font-orbitron text-4xl text-brand-primary md:text-5xl">
            Nacimos creando soluciones con IA antes de que fuera tendencia.
          </h3>
          <p className="font-inter text-lg leading-relaxed text-brand-muted">
            Crecen IA empezó como un laboratorio de ideas entre estrategas,
            creativos y desarrolladores. Hoy acompañamos a agencias y marcas que
            quieren automatizar, aprender y escalar sin perder el toque humano.
          </p>
          <p className="font-inter text-base text-brand-secondary">
            Cada proyecto inició como un experimento; ahora es una historia de
            adopción inteligente y crecimiento sostenible.
          </p>
        </motion.div>

        <motion.figure
          style={{ x: imageX }}
          className="relative h-[400px] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-primary via-white to-brand-secondary"
        >
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(61,43,255,0.25),transparent_60%)]" />
          <Image
            src="/images/about/history.jpg"
            alt="Laboratorio creativo de Crecen IA"
            fill
            className="object-cover opacity-75 mix-blend-multiply transition-opacity duration-500 hover:opacity-100"
            sizes="(min-width: 1024px) 40vw, 90vw"
          />
        </motion.figure>
      </div>
    </motion.section>
  ),
);

HistoryScene.displayName = "HistoryScene";
