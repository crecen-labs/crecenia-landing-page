import { motion } from "framer-motion";

import { consultingPhases } from "@/data/services/consulting-phases";

interface ConsultingDemoProps {
  isActive: boolean;
}

export function ConsultingDemo({ isActive }: ConsultingDemoProps) {
  return (
    <div className="flex h-full w-full flex-col justify-center rounded-xl bg-gradient-to-br from-orange-50 to-purple-50 p-4">
      <h4 className="mb-4 text-center text-sm font-semibold text-gray-800">
        Hoja de Ruta Estratégica
      </h4>

      <div className="relative">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.5 }}
          exit={{ scaleX: 0 }}
          className="absolute left-0 right-0 top-4 h-0.5 origin-left bg-brand-primary"
        />

        <div className="space-y-4">
          {consultingPhases.map((phase, index) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, x: -30 }}
              animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ delay: index * 0.4, duration: 0.5 }}
              exit={{ opacity: 0, x: 30 }}
              className="flex items-center gap-3"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={isActive ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: index * 0.4 + 0.2, duration: 0.3 }}
                exit={{ scale: 0 }}
                className="z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-primary shadow-lg"
              >
                <span className="text-xs font-bold text-white">{index + 1}</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: index * 0.4 + 0.3, duration: 0.4 }}
                className="min-w-0 flex-1 rounded-lg bg-white p-2 shadow-sm"
              >
                <p className="truncate text-xs font-semibold text-gray-800">{phase.title}</p>
                <p className="text-[10px] text-gray-500">{phase.duration}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
