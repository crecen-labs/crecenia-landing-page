import { motion } from "framer-motion";

import { heroContent } from "@/config/hero";

export function HeroHeadlines() {
  return (
    <div className="space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-orbitron text-6xl font-black tracking-tight text-white leading-tight md:text-7xl lg:text-8xl xl:text-9xl"
      >
        {heroContent.primaryHeadline}
      </motion.h1>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-orbitron text-2xl font-bold text-white/90 leading-tight md:text-3xl lg:text-4xl"
      >
        {heroContent.secondaryHeadline}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-inter text-lg text-white/80 leading-relaxed mx-auto max-w-2xl md:text-xl"
      >
        {heroContent.description}
      </motion.p>
    </div>
  );
}
