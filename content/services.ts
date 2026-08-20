export type BillingType = "hourly" | "tiered" | "flat" | "custom" | "free";

export type ServiceLine = {
  value: string;
  label: string;
  lane: "game" | "startup";
  billing: BillingType;
  /** Short human-readable price, shown in the estimator confirmation and pricing cards. */
  priceNote: string;
};

export const HOURLY_RATE = 30;

export const serviceLines: ServiceLine[] = [
  {
    value: "co-development",
    label: "Co-Development & Production Support",
    lane: "game",
    billing: "hourly",
    priceNote: "$30/hour",
  },
  {
    value: "full-cycle",
    label: "Full-Cycle Game Development",
    lane: "game",
    billing: "tiered",
    priceNote: "From $5,000",
  },
  {
    value: "art-animation-vfx",
    label: "Art, Animation & VFX",
    lane: "game",
    billing: "custom",
    priceNote: "Custom quote",
  },
  {
    value: "porting",
    label: "Porting",
    lane: "game",
    billing: "flat",
    priceNote: "$1,000 flat",
  },
  {
    value: "qa",
    label: "QA",
    lane: "game",
    billing: "hourly",
    priceNote: "$30/hour",
  },
  {
    value: "mvp-development",
    label: "MVP Development",
    lane: "startup",
    billing: "tiered",
    priceNote: "From $8,000",
  },
  {
    value: "product-scope-sprint",
    label: "Product Scope Sprint",
    lane: "startup",
    billing: "free",
    priceNote: "Free",
  },
  {
    value: "dedicated-product-team",
    label: "Dedicated Product Team",
    lane: "startup",
    billing: "hourly",
    priceNote: "$30/hour",
  },
  {
    value: "ai-feature-integration",
    label: "AI Feature Integration",
    lane: "startup",
    billing: "custom",
    priceNote: "Custom quote",
  },
];

export function getServiceLine(value: string) {
  return serviceLines.find((s) => s.value === value);
}
