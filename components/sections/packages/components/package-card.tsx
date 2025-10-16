import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import type { BillingCycle } from "@/types/packages/billing-cycle";
import type { PackagePlan } from "@/types/packages/package-plan";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PackageCardProps {
  plan: PackagePlan;
  billingCycle: BillingCycle;
  index: number;
}

export function PackageCard({ plan, billingCycle, index }: PackageCardProps) {
  const price =
    billingCycle === "monthly"
      ? plan.monthlyPrice
      : billingCycle === "yearly"
        ? plan.yearlyPrice
        : plan.upfrontPrice ?? plan.yearlyPrice;
  const priceCaption =
    billingCycle === "monthly"
      ? "Por mes"
      : billingCycle === "yearly"
        ? "Por año"
        : "Pago inmediato";
  const isPopular = Boolean(plan.popular);
  const isDisabled = plan.ctaDisabled || !plan.ctaHref;
  const buttonBaseClasses =
    "mt-auto rounded-full py-5 font-roboto-mono text-base transition-all";
  const enabledClasses = isPopular
    ? "bg-white text-brand-primary hover:bg-brand-light hover:scale-110"
    : "bg-brand-primary text-white hover:bg-brand-secondary hover:scale-105";
  const disabledClasses = isPopular
    ? "bg-white/60 text-brand-primary/60"
    : "bg-brand-primary/70 text-white/80";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <Card
        className={`relative h-full overflow-hidden rounded-3xl border transition-all duration-300 ${
          isPopular
            ? "scale-105 border-transparent bg-brand-primary text-white shadow-xl md:scale-110"
            : "border-gray-200 bg-white text-gray-900 shadow-md"
        }`}
      >
        <div
          className={`absolute inset-0 ${isPopular ? "bg-brand-primary" : ""} opacity-90`}
        />

        <div className="relative z-10 flex h-full flex-col p-10">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <p className={`mb-1 text-sm ${isPopular ? "text-white/80" : "text-gray-500"}`}>
                {priceCaption}
              </p>
              <h3
                className={`font-orbitron text-3xl font-bold ${
                  isPopular ? "text-white" : "text-brand-primary"
                }`}
              >
                {plan.name}
              </h3>
            </div>
            <div
              className={`flex flex-col items-end gap-1 rounded-xl px-4 py-2 ${
                isPopular ? "bg-white/20 text-white" : "bg-brand-primary/10 text-brand-primary"
              }`}
            >
              <span className="text-xl font-bold">{price}</span>
              <span
                className={`text-xs font-medium ${
                  isPopular ? "text-white/80" : "text-brand-primary/80"
                }`}
              >
                Negociable
              </span>
            </div>
          </div>

          <p
            className={`mb-6 font-inter text-base ${
              isPopular ? "text-white/90" : "text-gray-600"
            }`}
          >
            {plan.description}
          </p>

          <div className="mb-8 space-y-3">
            {plan.benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <Check
                  className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                    isPopular ? "text-white" : "text-brand-primary"
                  }`}
                />
                <span
                  className={`text-sm ${isPopular ? "text-white/90" : "text-gray-700"}`}
                >
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <p className={`mb-8 text-sm ${isPopular ? "text-white/80" : "text-gray-500"}`}>
            {plan.note}
          </p>

          <Button
            size="lg"
            disabled={isDisabled}
            className={`${buttonBaseClasses} ${
              isDisabled ? disabledClasses : enabledClasses
            }`}
            asChild={!isDisabled}
          >
            {isDisabled ? (
              <span>{plan.ctaLabel}</span>
            ) : (
              <Link href={plan.ctaHref!} rel="noopener noreferrer">
                {plan.ctaLabel}
              </Link>
            )}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
