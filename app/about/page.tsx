import type { Metadata } from "next";
import { CheckCircle2, Compass, Layers, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/Card";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_CONFIG.brandName}, our design-first engineering philosophy, and how we deliver digital products.`,
};

const PILLARS = [
  {
    icon: Compass,
    title: "Strategy Before Pixels",
    description:
      "Every engagement begins with audience clarity, conversion goals, and information architecture.",
  },
  {
    icon: Layers,
    title: "Reusable Design Systems",
    description:
      "We build modular component libraries so your website scales cleanly as your product line grows.",
  },
  {
    icon: Users,
    title: "Collaborative Delivery",
    description:
      "Transparent milestones, responsive previews across devices, and clean handoff documentation.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Studio"
        title="Designing & Engineering Digital Foundations That Scale"
        description="We combine UI/UX precision with modern Next.js engineering to help businesses launch credible, conversion-focused platforms."
      />

      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Card key={pillar.title} variant="light" className="p-8">
                  <div className="h-12 w-12 rounded-xl bg-[#0047FF]/10 text-[#0047FF] flex items-center justify-center mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-[#03103D]">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#5B6785] leading-relaxed">
                    {pillar.description}
                  </p>
                </Card>
              );
            })}
          </div>

          <Card variant="dark" className="mt-12 p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  Our Process
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
                  From Discovery to Production Launch
                </h2>
                <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
                  Our structured delivery workflow takes your product from
                  initial discovery to a fast, reliable production launch.
                </p>
              </div>
              <ul className="space-y-4">
                {[
                  "01. Discovery, requirements & wireframe alignment",
                  "02. Design system tokens & responsive UI components",
                  "03. Type-safe Next.js build & interactive verification",
                  "04. Production deployment & ongoing support",
                ].map((step) => (
                  <li key={step} className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="h-5 w-5 text-[#60A5FA] shrink-0" />
                    <span className="text-sm sm:text-base font-medium">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
