"use client";

import { motion } from "framer-motion";

import { HERO_BACKGROUND_GRADIENT } from "@/data/hero-section";
import { useScrollToSection } from "@/hooks/useScrollToSection";

import { HeroActions } from "@/components/sections/hero/components/hero-actions";
import { HeroHeadlines } from "@/components/sections/hero/components/hero-headlines";
import { NeuralNetworkBackground } from "@/components/sections/hero/components/neural-network-background";

export function HeroSection() {
  const scrollToSection = useScrollToSection();

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{ background: HERO_BACKGROUND_GRADIENT }}
      />

      <NeuralNetworkBackground />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-4xl space-y-12 text-center"
          >
            <HeroHeadlines />
            <HeroActions onDiscover={() => scrollToSection("chatbot-demo")} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
