"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { PropsWithChildren } from "react";

import { fadeInUp } from "@/components/animations/presets";

export function PageTransition({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      {...fadeInUp({ distance: 12, duration: 0.3 })}
      className="min-h-screen w-full"
    >
      {children}
    </motion.div>
  );
}
