"use client";

import { useRef } from "react";
import { motion, type MotionValue } from "framer-motion";

import {
  useParallaxArray,
  useScrollTransforms,
} from "@/components/animations/useScrollTransforms";
import { UseCasesCTA } from "@/components/sections/use-cases/components/use-cases-cta";
import { UseCasesGrid } from "@/components/sections/use-cases/components/use-cases-grid";
import { UseCasesHeader } from "@/components/sections/use-cases/components/use-cases-header";

export function UseCasesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress, values } = useScrollTransforms(
    sectionRef,
    [
      { key: "titleOpacity", input: [0, 0.12, 0.6, 1], output: [0, 1, 1, 0.45] },
      { key: "titleY", input: [0, 0.4, 1], output: [48, 0, -32] },
      { key: "gridOpacity", input: [0, 0.1, 0.85, 1], output: [0, 1, 1, 0.7] },
      { key: "gridY", input: [0, 1], output: [48, -32] },
    ],
    { offset: ["start end", "end start"] },
  );

  const { titleOpacity, titleY, gridOpacity, gridY } = values;

  const parallaxStart = [-24, 16, -8, 40]; // valores en px (ejemplo)
  const parallaxEnd = [32, -48, 56, -24]; // valores en px (ejemplo)
  const cardParallax: MotionValue<number>[] = useParallaxArray(
    scrollYProgress,
    parallaxStart,
    parallaxEnd,
  );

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
