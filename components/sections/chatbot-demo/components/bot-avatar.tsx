import { motion } from "framer-motion";
import Image from "next/image";

interface BotAvatarProps {
  animateGlow?: boolean;
  className?: string;
}

const glowKeyframes = [
  "0 0 0px rgba(61, 43, 255, 0)",
  "0 0 20px rgba(61, 43, 255, 0.6)",
  "0 0 0px rgba(61, 43, 255, 0)",
];

export function BotAvatar({ animateGlow = true, className }: BotAvatarProps) {
  return (
    <motion.div
      animate={animateGlow ? { boxShadow: glowKeyframes } : undefined}
      transition={
        animateGlow
          ? { duration: 2, repeat: Number.POSITIVE_INFINITY }
          : undefined
      }
      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-white border-2 border-brand-primary p-1 ${className ?? ""}`}
    >
      <Image
        src="/images/crecenia-logo.png"
        alt="CrecenIA"
        width={24}
        height={24}
        className="w-full h-full object-contain"
      />
    </motion.div>
  );
}
