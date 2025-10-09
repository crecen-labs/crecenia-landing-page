import { packages, type BillingCycle } from "@/data/packages-section";

import { PackageCard } from "./package-card";

interface PackagesGridProps {
  billingCycle: BillingCycle;
}

export function PackagesGrid({ billingCycle }: PackagesGridProps) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
      {packages.map((plan, index) => (
        <PackageCard
          key={plan.name}
          plan={plan}
          billingCycle={billingCycle}
          index={index}
        />
      ))}
    </div>
  );
}
