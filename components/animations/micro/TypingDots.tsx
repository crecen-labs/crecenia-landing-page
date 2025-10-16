import { motion } from "framer-motion";

interface TypingDotsProps {
  count?: number;
  delayStep?: number;
  duration?: number;
  className?: string;
}

export function TypingDots({
  count = 3,
  delayStep = 0.2,
  duration = 0.6,
  className = "flex gap-1",
}: TypingDotsProps) {
  return (
    <div className={className}>
      {Array.from({ length: count }).map((_, index) => {
        const delay = index * delayStep;

        return (
          <motion.span
            key={delay}
            className="h-2 w-2 rounded-full bg-brand-accent"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration,
              repeat: Number.POSITIVE_INFINITY,
              delay,
            }}
          />
        );
      })}
    </div>
  );
}

