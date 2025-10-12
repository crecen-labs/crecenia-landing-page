import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

import { automationSteps } from "@/data/services/automation-steps";

interface AutomationDemoProps {
  isActive: boolean;
}

export function AutomationDemo({ isActive }: AutomationDemoProps) {
  return (
    <div className="flex h-full w-full flex-col justify-center rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="space-y-3">
        {automationSteps.map((step, index) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, x: -50 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: index * 0.4, duration: 0.5 }}
            exit={{ opacity: 0, x: 50 }}
            className="flex items-center gap-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: index * 0.4 + 0.2, duration: 0.3 }}
              exit={{ scale: 0 }}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-primary shadow-lg"
            >
              <step.icon className="h-4 w-4 text-white" />
            </motion.div>

            <div className="min-w-0 flex-1">
              <motion.div
                initial={{ width: 0 }}
                animate={isActive ? { width: "100%" } : { width: 0 }}
                transition={{ delay: index * 0.4 + 0.3, duration: 0.5 }}
                className="h-1.5 rounded-full bg-brand-primary"
              />
              <p className="mt-1 truncate text-xs font-medium text-gray-700">{step.label}</p>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: index * 0.4 + 0.8, duration: 0.3 }}
              className="flex-shrink-0"
            >
              <CheckCircle className="h-4 w-4 text-green-500" />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
