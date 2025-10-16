import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

import { fadeInUpInView, scaleInInView, slideInLeftInView, slideInRightInView } from "@/components/animations/presets";
import { useScrollTransforms } from "@/components/animations/useScrollTransforms";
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

  const { values } = useScrollTransforms(
    ref,
    [
      { key: "opacity", input: [0, 0.2, 0.5, 0.8, 1], output: [0, 1, 1, 1, 0] },
      { key: "scale", input: [0, 0.2, 0.5, 0.8, 1], output: [0.95, 1, 1, 1, 0.95] },
      { key: "y", input: [0, 0.2, 0.5, 0.8, 1], output: [50, 0, 0, 0, -50] },
    ],
    { offset: ["start end", "end start"] },
  );

  const { opacity, scale, y } = values;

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
            {...slideInLeftInView({ offset: 50, duration: 0.8, delay: 0.2 })}
            className="flex flex-col justify-center space-y-6"
          >
            <motion.div
              {...scaleInInView({ from: 0.5, duration: 0.6, delay: 0.3 })}
              className="inline-flex items-center gap-3"
            >
              <span className="font-orbitron text-6xl font-bold text-brand-primary/20">
                {service.number}
              </span>
              <div className="h-1 w-16 bg-brand-primary" />
            </motion.div>

            <motion.div
              {...scaleInInView({ from: 0.5, duration: 0.6, delay: 0.4 })}
              className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-primary"
            >
              <service.icon className="h-10 w-10 text-white" />
            </motion.div>

            <motion.h3
              {...fadeInUpInView({ distance: 20, duration: 0.6, delay: 0.5 })}
              className="font-orbitron text-3xl font-bold text-brand-primary md:text-4xl"
            >
              {service.title}
            </motion.h3>

            <motion.p
              {...fadeInUpInView({ distance: 20, duration: 0.6, delay: 0.6 })}
              className="font-inter text-lg leading-relaxed text-gray-700"
            >
              {service.description}
            </motion.p>

            <motion.div
              {...fadeInUpInView({ distance: 20, duration: 0.6, delay: 0.7 })}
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
            {...slideInRightInView({ offset: 50, duration: 0.8, delay: 0.4 })}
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
