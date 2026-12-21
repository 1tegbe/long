export interface PricingTier {
  id: string;
  name: "Starter" | "Professional" | "Enterprise";
  description: string;
  priceLabel: string;
  billingNote: string;
  highlighted: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    description:
      "Ideal for startups and growing SMEs launching a clean, credible, mobile-ready web presence.",
    priceLabel: "₦250,000",
    billingNote: "One-time project investment",
    highlighted: false,
    features: [
      "Up to 5 responsive pages",
      "Mobile-first navigation & layout",
      "Validated contact & inquiry form",
      "Foundational SEO & speed optimization",
      "1 month post-launch support",
    ],
    ctaLabel: "Choose Starter",
    ctaHref: "/contact?plan=Starter",
  },
  {
    id: "professional",
    name: "Professional",
    description:
      "Built for ambitious brands needing custom product showcases, motion design, and higher lead conversion.",
    priceLabel: "₦550,000",
    billingNote: "Most popular package",
    highlighted: true,
    badge: "Recommended",
    features: [
      "Up to 12 custom-designed pages",
      "Interactive product showcase & filters",
      "Custom design system & scroll animations",
      "On-page SEO & analytics integration",
      "3 months priority maintenance & support",
    ],
    ctaLabel: "Choose Professional",
    ctaHref: "/contact?plan=Professional",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description:
      "Tailored software architecture for multi-product platforms, custom APIs, and enterprise scale.",
    priceLabel: "₦1,200,000+",
    billingNote: "Custom scope & SLA",
    highlighted: false,
    features: [
      "Unlimited pages & modular architecture",
      "Custom API, CMS, or payment integration",
      "Dedicated UI/UX & engineering sprint",
      "Comprehensive performance & security audit",
      "12 months SLA & ongoing retainer",
    ],
    ctaLabel: "Request Custom Quote",
    ctaHref: "/contact?plan=Enterprise",
  },
];
