import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";

import { marketingMetrics } from "@/data/services/marketing-metrics";

interface MarketingDemoProps {
  isActive: boolean;
}

const BAR_HEIGHTS = [40, 65, 45, 80, 70, 90];

export function MarketingDemo({ isActive }: MarketingDemoProps) {
  return (
    <div className="h-full w-full rounded-xl bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="mb-4 flex items-center gap-2">
        <BarChart3 className="h-4 w-4 text-brand-primary" />
        <h4 className="text-sm font-semibold text-gray-800">Dashboard de Marketing</h4>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        {marketingMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: index * 0.3, duration: 0.5 }}
            exit={{ opacity: 0, y: 20 }}
            className="rounded-lg bg-white p-2 shadow-sm"
          >
            <p className="mb-0.5 text-[10px] text-gray-500">{metric.label}</p>
            <motion.p
              initial={{ scale: 0 }}
              animate={isActive ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: index * 0.3 + 0.2, duration: 0.4 }}
              exit={{ scale: 0 }}
              className="text-lg font-bold text-brand-primary"
            >
              {metric.value}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isActive ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: index * 0.3 + 0.4, duration: 0.3 }}
              className="text-[10px] font-medium text-green-600"
            >
              {metric.increase}
            </motion.p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="origin-left"
      >
        <div className="rounded-lg bg-white p-3 shadow-sm">
          <div className="flex h-24 items-end justify-between gap-1">
            {BAR_HEIGHTS.map((height, index) => (
              <motion.div
                key={height}
                initial={{ height: 0 }}
                animate={isActive ? { height: `${height}%` } : { height: 0 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-brand-primary to-brand-secondary"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
