import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Client Feedback"
          title="Trusted by Growing Teams"
          description="Hear from Nigerian founders and business leaders who partnered with Longtech to launch and scale online."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.08} className="flex">
              <Card
                variant="muted"
                className="w-full p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#0047FF] mb-4" />
                  <p className="text-sm sm:text-base text-[#03103D] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-[#DCE3F2]">
                  <p className="text-sm font-bold text-[#03103D]">{item.author}</p>
                  <p className="text-xs text-[#5B6785] mt-0.5">
                    {item.role} &middot; {item.company}
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
