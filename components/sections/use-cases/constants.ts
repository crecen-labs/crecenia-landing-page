import type { MotionValue } from "framer-motion";

export type ParallaxTransforms = {
  titleOpacity: MotionValue<number>;
  titleY: MotionValue<string | number>;
  gridOpacity: MotionValue<number>;
  gridY: MotionValue<string | number>;
  cardParallax: MotionValue<string | number>[];
};
