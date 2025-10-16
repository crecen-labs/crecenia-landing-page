import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface HeroActionsProps {
  onDiscover: () => void;
}

export function HeroActions({ onDiscover }: HeroActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="flex flex-col items-center justify-center gap-4 sm:flex-row"
    >
      <Button
        asChild
        size="lg"
        className="group rounded-full bg-white px-8 py-6 font-inter text-lg font-semibold text-brand-primary shadow-lg transition-all duration-300 hover:scale-105 hover:bg-brand-primary hover:text-white"
      >
        <Link href="/solicitar-demo">
          <span className="relative z-10">Solicita tu demo</span>
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={onDiscover}
        className="group rounded-full border-2 border-white bg-transparent px-8 py-6 font-inter text-lg font-medium text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-brand-primary hover:text-brand-primary"
      >
        Descubre cómo funciona
        <ArrowDown className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" />
      </Button>
    </motion.div>
  );
}
