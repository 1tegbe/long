import { FAQ } from "@/components/home/FAQ";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { PricingSection } from "@/components/home/PricingSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <PricingSection />
      <FeaturesSection />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
