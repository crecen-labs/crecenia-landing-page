"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useCases } from "@/data/use-cases";

export function UseCasesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.6, 1],
    [0, 1, 1, 0.45]
  );
  const titleY = useTransform(scrollYProgress, [0, 0.4, 1], [48, 0, -32]);

  const gridOpacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.85, 1],
    [0, 1, 1, 0.7]
  );
  const gridY = useTransform(scrollYProgress, [0, 1], ["12%", "-8%"]);

  const cardParallax = [
    useTransform(scrollYProgress, [0, 1], ["-6%", "8%"]),
    useTransform(scrollYProgress, [0, 1], ["4%", "-12%"]),
    useTransform(scrollYProgress, [0, 1], ["-2%", "14%"]),
    useTransform(scrollYProgress, [0, 1], ["10%", "-6%"]),
  ];

  return (
    <motion.section
      id="casos-de-uso"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden />

      <div className="container mx-auto flex min-h-[150vh] flex-col justify-between px-4 py-24">
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="sticky top-[18vh] mx-auto max-w-3xl text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-orbitron text-4xl font-semibold text-[color:var(--brand-primary)] md:text-6xl"
          >
            La IA en acción
          </motion.h2>
          <div className="w-32 h-1 bg-brand-primary mx-auto mt-6" />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 font-inter text-lg text-[color:var(--brand-muted)] md:text-xl"
          >
            Exploramos industrias clave con soluciones inteligentes que elevan
            la experiencia, automatizan procesos y detectan oportunidades en
            tiempo real.
          </motion.p>
        </motion.div>

        <motion.div
          style={{ opacity: gridOpacity, y: gridY }}
          className="mt-32 grid gap-8 md:grid-cols-2"
        >
          {useCases.map((item, index) => (
            <motion.article
              key={item.title}
              style={{ y: cardParallax[index] }}
              className="group relative isolate overflow-hidden rounded-3xl border border-[color:var(--brand-light)] bg-white/80 pb-28 pt-24 shadow-[0_24px_70px_rgba(15,23,42,0.08)] transition-transform duration-500 will-change-transform hover:-translate-y-3"
            >
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  priority={index === 0}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 768px) 45vw, 90vw"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/30 to-transparent" />
              </div>

              <div className="relative z-10 flex h-full flex-col items-start gap-6 px-10">
                <span className="font-roboto-mono text-xs uppercase tracking-[0.4em] text-white/70">
                  {item.title}
                </span>
                <h3 className="font-orbitron text-2xl text-white md:text-3xl">
                  {item.caption}
                </h3>
                <Link
                  href="/casos"
                  className="mt-auto inline-flex items-center gap-3 rounded-full bg-white/15 px-4 py-2 font-roboto-mono text-sm uppercase tracking-[0.3em] text-white transition-colors duration-300 group-hover:bg-white/25 group-hover:text-white"
                >
                  <span>Conocer más</span>
                  <span aria-hidden className="text-lg tracking-normal">
                    &rarr;
                  </span>
                </Link>
              </div>

              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute inset-x-10 top-8 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                <div className="absolute -bottom-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.6 }}
        className="relative z-10 flex justify-center py-24"
      >
        <div className="container mx-auto px-4 flex justify-center">
          <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeInOut" }}
        className="w-full max-w-3xl"
          >
        <div className="rounded-3xl bg-[color:var(--brand-primary)] shadow-xl p-10 flex flex-col items-center">
            <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeInOut" }}
            className="mx-auto max-w-4xl font-orbitron text-3xl text-white mb-8 text-center leading-relaxed"
            >
            ¿Y si tu negocio fuera el siguiente en automatizarse con IA?
            </motion.p>
          <Link
            href="/solicitar-demo"
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-roboto-mono text-sm uppercase tracking-[0.3em] text-[color:var(--brand-primary)] shadow transition hover:bg-brand-secondary hover:text-white hover:scale-105 duration-300"
          >
            <span>Solicita tu demo</span>
            <span aria-hidden className="text-lg tracking-normal">→</span>
          </Link>
        </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
