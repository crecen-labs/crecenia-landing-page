"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { PropsWithChildren, useEffect, useState } from "react";

import { fadeInUp } from "@/components/animations/presets";

export function PageTransition({ children }: PropsWithChildren) {
  const pathname = usePathname();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const animation = fadeInUp({ distance: 12, duration: 0.3 });
  const { initial, animate, transition } = animation;

  return (
    <motion.div
      key={pathname}
      initial={isHydrated ? initial : animate}
      animate={animate}
      transition={transition}
      className="min-h-screen w-full"
    >
      {children}
    </motion.div>
  );
}
