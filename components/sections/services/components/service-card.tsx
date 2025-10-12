import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";

import type { ServiceItem } from "@/types/services/services-item";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AutomationDemo } from "./demos/automation-demo";
import { ChatbotDemo } from "./demos/chatbot-demo";
import { ConsultingDemo } from "./demos/consulting-demo";
import { MarketingDemo } from "./demos/marketing-demo";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isDemoActive, setIsDemoActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0, 1, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0.95, 1, 1, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [50, 0, 0, 0, -50]);

  const handleDemoClick = () => {
    setIsDemoActive(false);
    setTimeout(() => setIsDemoActive(true), 100);
  };

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      transition={{ duration: 0.8 }}
      className="flex min-h-[80vh] items-center justify-center py-12"
    >
      <Card className="relative mx-4 w-full max-w-4xl overflow-hidden border-none shadow-2xl">
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" />

        <div className="relative z-10 grid gap-8 p-8 md:grid-cols-2 md:p-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex flex-col justify-center space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-flex items-center gap-3"
            >
              <span className="font-orbitron text-6xl font-bold text-brand-primary/20">
                {service.number}
              </span>
              <div className="h-1 w-16 bg-brand-primary" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-primary"
            >
              <service.icon className="h-10 w-10 text-white" />
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-orbitron text-3xl font-bold text-brand-primary md:text-4xl"
            >
              {service.title}
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="font-inter text-lg leading-relaxed text-gray-700"
            >
              {service.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <Button
                onClick={handleDemoClick}
                className="flex items-center gap-2 rounded-xl bg-brand-primary px-8 py-6 font-roboto-mono text-lg text-white transition-all duration-300 hover:scale-105 hover:bg-brand-secondary"
              >
                <Play className="h-5 w-5" />
                {service.action}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center justify-center"
          >
            <div className="relative h-full min-h-[300px] w-full">
              <ServiceDemo demoType={service.demoType} isActive={isDemoActive} />
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
}

interface ServiceDemoProps {
  demoType: ServiceItem["demoType"];
  isActive: boolean;
}

function ServiceDemo({ demoType, isActive }: ServiceDemoProps) {
  switch (demoType) {
    case "chatbot":
      return <ChatbotDemo isActive={isActive} />;
    case "automation":
      return <AutomationDemo isActive={isActive} />;
    case "marketing":
      return <MarketingDemo isActive={isActive} />;
    case "consulting":
      return <ConsultingDemo isActive={isActive} />;
    default:
      return null;
  }
}
