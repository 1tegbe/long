import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare Starter, Professional, and Enterprise packages and review frequently asked questions.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Packages & Rates"
        title="Clear, Structured Engagement Tiers"
        description="Compare deliverables across Starter, Professional, and Enterprise packages."
      />
      <PricingSection />
      <FAQ />
      <FinalCTA />
    </>
  );
}
