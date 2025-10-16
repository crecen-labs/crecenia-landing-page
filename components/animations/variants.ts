import type { Variants } from "framer-motion";

export function staggerContainer(stagger = 0.12, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}

export function fadeInItem(distance = 20, duration = 0.5): Variants {
  return {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration },
    },
  };
}

