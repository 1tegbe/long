import {
  BarChart3,
  Headphones,
  Layers,
  ShieldCheck,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { FEATURES, type FeatureItem } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const ICON_MAP: Record<FeatureItem["iconName"], LucideIcon> = {
  Zap,
  ShieldCheck,
  Layers,
  Smartphone,
  BarChart3,
  Headphones,
};

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-pattern-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Partner With Us"
          title="Engineered for Real-World Performance"
          description="Every deliverable combines clean design systems, accessible code, and measurable business outcomes."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName];
            return (
              <ScrollReveal key={feature.id} delay={index * 0.06}>
                <Card variant="light" className="h-full p-7">
                  <div className="h-11 w-11 rounded-xl bg-[#0047FF]/10 text-[#0047FF] flex items-center justify-center mb-5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#03103D]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5B6785] leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
