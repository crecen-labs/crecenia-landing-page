"use client";

import { motion } from "framer-motion";
import type { MotionValue } from "framer-motion";

import { useCases } from "@/data/use-cases/use-cases";

import { UseCaseCard } from "./use-case-card";

interface UseCasesGridProps {
  gridOpacity: MotionValue<number>;
  gridY: MotionValue<number>;
  cardParallax: MotionValue<number>[];
}

export function UseCasesGrid({ gridOpacity, gridY, cardParallax }: UseCasesGridProps) {
  return (
    <motion.div style={{ opacity: gridOpacity, y: gridY }} className="mt-32 grid gap-8 md:grid-cols-2">
      {useCases.map((item, index) => {
        const parallaxY =
          cardParallax[index % cardParallax.length] ?? cardParallax[0];

        return (
          <UseCaseCard
            key={item.title}
            title={item.title}
            caption={item.caption}
            link={item.link}
            image={item.image}
            priority={index === 0}
            parallaxY={parallaxY}
            tagLabel={item.tagLabel}
            tagClasses={item.tagClasses}
            overlayClasses={item.overlayClasses}
            disabled={item.disabled}
          />
        );
      })}
    </motion.div>
  );
}
