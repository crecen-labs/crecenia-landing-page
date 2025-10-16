import { motion } from "framer-motion";

import type { BillingCycle } from "@/types/packages/billing-cycle";

interface BillingToggleProps {
  billingCycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

export function BillingToggle({ billingCycle, onChange }: BillingToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mx-auto mt-8 mb-24 flex w-fit items-center justify-center gap-2 rounded-full border border-brand-primary/20 bg-white px-3 py-2 shadow-sm"
    >
      <ToggleButton
        active={billingCycle === "monthly"}
        label="Facturación mensual"
        onClick={() => onChange("monthly")}
      />
      <ToggleButton
        active={billingCycle === "yearly"}
        label="Facturación anual"
        onClick={() => onChange("yearly")}
      />
      <ToggleButton
        active={billingCycle === "upfront"}
        label="Pago inmediato"
        onClick={() => onChange("upfront")}
      />
    </motion.div>
  );
}

interface ToggleButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function ToggleButton({ label, active, onClick }: ToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
        active
          ? "bg-brand-primary text-white shadow"
          : "text-gray-600 hover:text-brand-primary"
      }`}
    >
      {label}
    </button>
  );
}
