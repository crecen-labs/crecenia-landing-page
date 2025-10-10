export type PackagePlan = {
  name: string;
  description: string;
  monthlyPrice: string;
  yearlyPrice: string;
  note: string;
  benefits: readonly string[];
  ctaLabel: string;
  popular?: boolean;
};