import { useScroll, useTransform, type MotionValue, type UseScrollOptions } from "framer-motion";
import type { RefObject } from "react";

type TransformEntry<TName extends string> = {
  key: TName;
  input: number[];
  output: number[];
};

type ScrollTransformsResult<TName extends string> = {
  scrollYProgress: MotionValue<number>;
  values: Record<TName, MotionValue<number>>;
};

export function useScrollTransforms<TName extends string>(
  target: RefObject<Element | null>,
  entries: ReadonlyArray<TransformEntry<TName>>,
  options?: UseScrollOptions,
): ScrollTransformsResult<TName> {
  const { scrollYProgress } = useScroll({
    target,
    ...options,
  });

  const values = {} as Record<TName, MotionValue<number>>;

  for (const entry of entries) {
    values[entry.key] = useTransform(scrollYProgress, entry.input, entry.output);
  }

  return { scrollYProgress, values };
}

export function useParallaxArray(
  scrollYProgress: MotionValue<number>,
  startValues: ReadonlyArray<number>,
  endValues: ReadonlyArray<number>,
): MotionValue<number>[] {
  return startValues.map((start, index) => {
    const end = endValues[index] ?? endValues[endValues.length - 1] ?? start;
    return useTransform(scrollYProgress, [0, 1], [start, end]);
  });
}
