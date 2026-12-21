import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/home/FinalCTA";
import { SERVICES } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our custom web engineering, UI/UX product design, digital commerce, and optimization services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Full-Stack Frontend & Digital Product Services"
        description="Structured capabilities tailored to launch, scale, and optimize modern web platforms."
      />

      <section className="py-16 sm:py-24 bg-[#F4F7FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <Card
                key={service.id}
                variant="light"
                className="p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0047FF]">
                    {service.category}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-[#03103D]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#5B6785] leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#DCE3F2] pt-6">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 h-5 w-5 rounded-full bg-[#0047FF]/10 text-[#0047FF] flex items-center justify-center shrink-0">
                          <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="text-sm text-[#03103D]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  href={`/contact?product=${encodeURIComponent(service.title)}`}
                  variant="secondary"
                  size="md"
                  fullWidth
                >
                  Discuss {service.title}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
