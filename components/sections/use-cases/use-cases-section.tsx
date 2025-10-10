"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

import { UseCasesCTA } from "@/components/sections/use-cases/components/use-cases-cta";
import { UseCasesGrid } from "@/components/sections/use-cases/components/use-cases-grid";
import { UseCasesHeader } from "@/components/sections/use-cases/components/use-cases-header";

export function UseCasesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // todos los useTransform devuelven number para evitar % (strings)
  const titleOpacity = useTransform<number, number>(
    scrollYProgress,
    [0, 0.12, 0.6, 1],
    [0, 1, 1, 0.45]
  );
  const titleY = useTransform<number, number>(scrollYProgress, [0, 0.4, 1], [48, 0, -32]);

  const gridOpacity = useTransform<number, number>(
    scrollYProgress,
    [0, 0.1, 0.85, 1],
    [0, 1, 1, 0.7]
  );
  // usar px en lugar de "12%" / "-8%"
  const gridY = useTransform<number, number>(scrollYProgress, [0, 1], [48, -32]);

  const parallaxStart = [-24, 16, -8, 40]; // valores en px (ejemplo)
  const parallaxEnd = [32, -48, 56, -24]; // valores en px (ejemplo)
  const cardParallax: MotionValue<number>[] = parallaxStart.map((start, index) => {
    const end = parallaxEnd[index] ?? parallaxEnd[parallaxEnd.length - 1];
    return useTransform<number, number>(scrollYProgress, [0, 1], [start, end]);
  });

  return (
    <motion.section
      id="casos-de-uso"
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden />

      <div className="container mx-auto flex min-h-[150vh] flex-col justify-between px-4 py-24">
        <UseCasesHeader titleOpacity={titleOpacity} titleY={titleY} />
        <UseCasesGrid gridOpacity={gridOpacity} gridY={gridY} cardParallax={cardParallax} />
      </div>

      <UseCasesCTA />
    </motion.section>
  );
}
