import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="bg-hero-grid rounded-3xl px-6 py-14 sm:px-12 sm:py-20 text-center text-white border border-white/10 shadow-card-dark">
          <div className="max-w-2xl mx-auto">
            <span className="inline-flex items-center rounded-full bg-[#60A5FA]/15 border border-[#60A5FA]/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mb-5">
              Ready to Launch
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Let&apos;s Build Your Next{" "}
              <span className="text-[#60A5FA]">Digital Platform</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed">
              Share your goals, select a package, or request a tailored product
              walkthrough with our engineering team.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="/pricing"
                variant="outline-dark"
                size="lg"
                className="w-full sm:w-auto"
              >
                Compare Packages
              </Button>
            </div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
