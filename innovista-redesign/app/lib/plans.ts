import {
  servicesData,
  type ServiceData,
  type Plan,
  type BillingType,
  getServiceData,
  formatPrice,
  formatPlanLine,
} from "./services-data";

// Re-export new canonical types and helpers
export type { BillingType, Plan, ServiceData };
export { servicesData, getServiceData, formatPrice, formatPlanLine };

// Backward-compatible ServicePlan type (used by checkout and service pages)
export type ServicePlan = {
  id: string;
  name: string;
  price: number;
  cadence: "monthly" | "one-time";
  description: string;
  features: string[];
  popular?: boolean;
};

// Backward-compatible servicePlans record derived from servicesData
export const servicePlans: Record<string, ServicePlan[]> = Object.fromEntries(
  servicesData.map((service) => [
    service.slug,
    service.plans.map((plan) => ({
      id: plan.id,
      name: plan.name,
      price: plan.priceUsd,
      cadence: plan.billingType,
      description: "",
      features: plan.features,
      popular: undefined,
    })),
  ])
);

export const planComparisonRows = [
  { label: "Strategy and priorities", values: ["Core", "Growth-focused", "Tailored"] },
  { label: "Optimization support", values: ["Foundational", "Ongoing", "Advanced"] },
  { label: "Performance reviews", values: ["Monthly summary", "Monthly review", "Detailed reporting"] },
  { label: "Communication", values: ["Email", "Priority email", "Dedicated"] },
];

export function getPlan(serviceSlug: string, planId: string): ServicePlan | undefined {
  return servicePlans[serviceSlug]?.find((plan) => plan.id === planId);
}

export function isServiceSlug(value: string): value is keyof typeof servicePlans {
  return value in servicePlans;
}

export function isPlanId(serviceSlug: string, planId: string): boolean {
  return servicePlans[serviceSlug]?.some((plan) => plan.id === planId) ?? false;
}

