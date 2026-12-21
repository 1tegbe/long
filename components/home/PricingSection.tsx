import { ArrowRight, Check } from "lucide-react";
import { PRICING_TIERS } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollFloat, ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Packages"
          title="Flexible Plans for Every Stage of Growth"
          description="Compare our Starter, Professional, and Enterprise packages to find the right scope and support level for your business."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const isHighlighted = tier.highlighted;

            return (
              <ScrollFloat
                key={tier.id}
                offset={isHighlighted ? 26 : 14}
                className="flex"
              >
                <ScrollReveal delay={index * 0.08} className="flex w-full">
                  <Card
                  variant={isHighlighted ? "dark" : "light"}
                  className={cn(
                    "w-full p-7 sm:p-8 flex flex-col justify-between relative",
                    isHighlighted &&
                      "ring-2 ring-[#0047FF] lg:-my-3 lg:py-10"
                  )}
                >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3
                      className={cn(
                        "text-xl font-bold",
                        isHighlighted ? "text-white" : "text-[#03103D]"
                      )}
                    >
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="rounded-full bg-[#0047FF] px-3 py-1 text-xs font-semibold text-white">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p
                    className={cn(
                      "text-sm leading-relaxed min-h-[3rem]",
                      isHighlighted ? "text-white/75" : "text-[#5B6785]"
                    )}
                  >
                    {tier.description}
                  </p>

                  <div
                    className={cn(
                      "mt-6 pb-6 border-b",
                      isHighlighted ? "border-white/15" : "border-[#DCE3F2]"
                    )}
                  >
                    <div
                      className={cn(
                        "text-2xl sm:text-3xl font-extrabold tracking-tight",
                        isHighlighted ? "text-white" : "text-[#03103D]"
                      )}
                    >
                      {tier.priceLabel}
                    </div>
                    <p
                      className={cn(
                        "mt-1 text-xs font-medium",
                        isHighlighted ? "text-white/60" : "text-[#5B6785]"
                      )}
                    >
                      {tier.billingNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-0.5 h-5 w-5 rounded-full flex items-center justify-center shrink-0",
                            isHighlighted
                              ? "bg-[#60A5FA]/20 text-[#93C5FD]"
                              : "bg-[#0047FF]/10 text-[#0047FF]"
                          )}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <span
                          className={cn(
                            "text-sm leading-snug",
                            isHighlighted ? "text-white/85" : "text-[#03103D]"
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    href={tier.ctaHref}
                    variant={isHighlighted ? "primary" : "secondary"}
                    size="lg"
                    fullWidth
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
                  </Card>
                </ScrollReveal>
              </ScrollFloat>
            );
          })}
        </div>
      </div>
    </section>
  );
}
