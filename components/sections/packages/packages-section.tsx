"use client";

import { useState } from "react";

import type { BillingCycle } from "@/types/packages/billing-cycle";

import { BillingToggle } from "@/components/sections/packages/components/billing-toggle";
import { PackagesGrid } from "@/components/sections/packages/components/packages-grid";
import { PackagesHeader } from "@/components/sections/packages/components/packages-header";

export function PackagesSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");

  return (
    <section id="paquetes" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary to-brand-primary/80" />

      <div className="container relative z-10 mx-auto px-4">
        <PackagesHeader />
        <BillingToggle billingCycle={billingCycle} onChange={setBillingCycle} />
        <PackagesGrid billingCycle={billingCycle} />
      </div>
    </section>
  );
}
