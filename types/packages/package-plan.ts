export type PackagePlan = {
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  upfrontPrice?: string;
  note: string;
  benefits: readonly string[];
  ctaLabel: string;
  ctaHref?: string;
  ctaDisabled?: boolean;
  popular?: boolean;
};
