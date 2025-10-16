import type { MotionProps } from "framer-motion";

type BaseOptions = {
  delay?: number;
  duration?: number;
  ease?: MotionProps["transition"];
};

type FadeOptions = BaseOptions & {
  distance?: number;
};

type InViewOptions = FadeOptions & {
  once?: boolean;
  amount?: number;
};

export function fadeInUp(options: FadeOptions = {}): MotionProps {
  const {
    distance = 24,
    duration = 0.6,
    delay = 0,
    ease,
  } = options;

  return {
    initial: { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}

export function fadeInUpInView(options: InViewOptions = {}): MotionProps {
  const {
    distance = 24,
    duration = 0.6,
    delay = 0,
    once = true,
    amount = 0.3,
    ease,
  } = options;

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once, amount },
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}

export function fadeIn(options: BaseOptions = {}): MotionProps {
  const {
    duration = 0.5,
    delay = 0,
    ease,
  } = options;

  return {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}

type SlideOptions = BaseOptions & {
  offset?: number;
};

type Axis = "x" | "y";

function slideInAxis(axis: Axis, direction: 1 | -1, options: SlideOptions, inView: boolean): MotionProps {
  const {
    offset = 32,
    duration = 0.6,
    delay = 0,
    ease,
  } = options;

  const initialOffset = direction * offset;
  const initial = axis === "x" ? { opacity: 0, x: initialOffset } : { opacity: 0, y: initialOffset };
  const animateTarget = axis === "x" ? { opacity: 1, x: 0 } : { opacity: 1, y: 0 };

  if (inView) {
    return {
      initial,
      whileInView: animateTarget,
      viewport: { once: true, amount: 0.3 },
      transition: {
        duration,
        delay,
        ease: ease ?? "easeOut",
      },
    };
  }

  return {
    initial,
    animate: animateTarget,
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}

export function slideInLeft(options: SlideOptions = {}): MotionProps {
  return slideInAxis("x", -1, options, false);
}

export function slideInRight(options: SlideOptions = {}): MotionProps {
  return slideInAxis("x", 1, options, false);
}

export function slideInLeftInView(options: SlideOptions = {}): MotionProps {
  return slideInAxis("x", -1, options, true);
}

export function slideInRightInView(options: SlideOptions = {}): MotionProps {
  return slideInAxis("x", 1, options, true);
}

export function scaleIn(options: BaseOptions & { from?: number } = {}): MotionProps {
  const {
    from = 0.8,
    duration = 0.4,
    delay = 0,
    ease,
  } = options;

  return {
    initial: { opacity: 0, scale: from },
    animate: { opacity: 1, scale: 1 },
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}

export function scaleInInView(options: BaseOptions & { from?: number; amount?: number; once?: boolean } = {}): MotionProps {
  const {
    from = 0.8,
    duration = 0.6,
    delay = 0,
    amount = 0.3,
    once = true,
    ease,
  } = options;

  return {
    initial: { opacity: 0, scale: from },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once, amount },
    transition: {
      duration,
      delay,
      ease: ease ?? "easeOut",
    },
  };
}
