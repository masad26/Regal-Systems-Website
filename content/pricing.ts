export type PricingTier = {
  name: string;
  price: string;
  timeframe: string;
  features: string[];
};

type PricingEntryBase = {
  slug: string;
  lane: "game" | "startup";
  title: string;
  description: string;
};

export type PricingEntry =
  | (PricingEntryBase & { kind: "hourly"; rate: string })
  | (PricingEntryBase & { kind: "tiered"; tiers: PricingTier[] })
  | (PricingEntryBase & { kind: "flat"; price: string; condition: string })
  | (PricingEntryBase & { kind: "custom" })
  | (PricingEntryBase & { kind: "free"; turnaround: string });

export const pricingEntries: PricingEntry[] = [
  {
    slug: "co-development",
    lane: "game",
    kind: "hourly",
    title: "Co-Development & Production Support",
    description:
      "Slots into your existing Unity pipeline for a sprint or a feature, billed for the hours worked.",
    rate: "$30/hour",
  },
  {
    slug: "full-cycle",
    lane: "game",
    kind: "tiered",
    title: "Full-Cycle Game Development",
    description: "Concept-to-release Unity development, in three fixed-scope tiers.",
    tiers: [
      {
        name: "The Prototype",
        price: "$5,000",
        timeframe: "4 Weeks",
        features: ["1-2 Core Mechanics", "Basic UI/UX", "Perfect for Investor Demo"],
      },
      {
        name: "The Soft Launch",
        price: "$10,000",
        timeframe: "8 Weeks",
        features: [
          "Full Game Loop & Progression",
          "AdMob & IAP Integration",
          "Custom Art Integration",
        ],
      },
      {
        name: "The Publisher Pitch",
        price: "$20,000",
        timeframe: "16 Weeks",
        features: ["Multiplayer & Advanced AI", "ASO Optimization", "30 Days Bug Support"],
      },
    ],
  },
  {
    slug: "art-animation-vfx",
    lane: "game",
    kind: "custom",
    title: "Art, Animation & VFX",
    description:
      "Priced against your specific art direction, asset count, and animation complexity.",
  },
  {
    slug: "porting",
    lane: "game",
    kind: "flat",
    title: "Porting",
    description: "Cross-platform porting and store submission for an already-built game.",
    price: "$1,000",
    condition:
      "Applies when your build is already bug-free and performance-ready. If it needs QA work first, that's billed hourly.",
  },
  {
    slug: "qa",
    lane: "game",
    kind: "hourly",
    title: "QA",
    description: "Bug hunting, performance passes, and certification testing, billed hourly.",
    rate: "$30/hour",
  },
  {
    slug: "mvp-development",
    lane: "startup",
    kind: "tiered",
    title: "MVP Development",
    description: "Full-cycle mobile app development, in three fixed-scope tiers.",
    tiers: [
      {
        name: "Validation MVP",
        price: "$8,000",
        timeframe: "6 Weeks",
        features: ["Core Features only", "Basic UI/UX", "Simple Backend"],
      },
      {
        name: "Growth MVP",
        price: "$15,000",
        timeframe: "10 Weeks",
        features: [
          "Up to 8 Custom Screens",
          "Payment Gateway (Stripe/Apple Pay)",
          "App Store Submission",
        ],
      },
      {
        name: "Scale-Ready App",
        price: "$30,000+",
        timeframe: "Custom timeline",
        features: ["Custom AWS Architecture", "AI Features & Real-time Chat", "60 Days Maintenance"],
      },
    ],
  },
  {
    slug: "product-scope-sprint",
    lane: "startup",
    kind: "free",
    title: "Product Scope Sprint",
    description:
      "Send your requirements and we'll turn them into a detailed report: scope, plan, and price.",
    turnaround: "24 hours",
  },
  {
    slug: "dedicated-product-team",
    lane: "startup",
    kind: "hourly",
    title: "Dedicated Product Team",
    description: "Post-launch iteration and scaling, billed for the hours worked.",
    rate: "$30/hour",
  },
  {
    slug: "ai-feature-integration",
    lane: "startup",
    kind: "custom",
    title: "AI Feature Integration",
    description: "Priced against the specific AI feature and how it integrates with your product.",
  },
];

export function getPricingByLane(lane: PricingEntry["lane"]) {
  return pricingEntries.filter((p) => p.lane === lane);
}

export const pricingFaqs = [
  {
    question: "How much does an MVP cost?",
    answer:
      "MVP Development is tiered: Validation MVP starts at $8,000 (6 weeks), Growth MVP at $15,000 (10 weeks), and Scale-Ready App at $30,000+ on a custom timeline.",
  },
  {
    question: "How much does full-cycle game development cost?",
    answer:
      "Also tiered: The Prototype starts at $5,000 (4 weeks), The Soft Launch at $10,000 (8 weeks), and The Publisher Pitch at $20,000 (16 weeks).",
  },
  {
    question: "Is the Product Scope Sprint really free?",
    answer:
      "Yes. Send us your requirements and we'll send back a detailed report, scope, and price within 24 hours, at no charge.",
  },
  {
    question: "Do you work hourly or fixed-fee?",
    answer:
      "Both, by service line. Co-Development, QA, and Dedicated Product Team run hourly at $30/hour. Full-Cycle Game Development and MVP Development are tiered fixed-fee. Porting is a flat $1,000. Art, Animation & VFX and AI Feature Integration are custom-quoted.",
  },
  {
    question: "What does porting to a new platform cost?",
    answer:
      "A flat $1,000, when your build is already bug-free and performance-ready. If it needs QA work first, that's billed hourly at $30/hour.",
  },
  {
    question: "How is Art, Animation & VFX or AI Feature Integration priced?",
    answer:
      "Both are custom-quoted against your specific requirements. Send us the details through the estimator and we'll follow up within 24 hours with a tailored price.",
  },
];
