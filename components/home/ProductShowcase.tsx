import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollFloat, ScrollReveal } from "@/components/ui/ScrollReveal";

interface ProductShowcaseProps {
  items?: ProductItem[];
  showViewAll?: boolean;
}

export function ProductShowcase({
  items = PRODUCTS.filter((p) => p.featured),
  showViewAll = true,
}: ProductShowcaseProps) {
  return (
    <section className="py-16 sm:py-24 bg-pattern-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Featured Products"
            title="Built for Clarity, Speed & Conversion"
            description="Explore modular web platforms and digital products designed to adapt seamlessly across every screen size."
            align="left"
          />
          {showViewAll && (
            <Button
              href="/products"
              variant="outline-light"
              size="md"
              className="shrink-0 self-start md:self-auto"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((product, index) => (
            <ScrollFloat
              key={product.id}
              offset={index % 2 === 0 ? 18 : 30}
            >
              <ScrollReveal delay={index * 0.08} className="h-full">
                <Card
                  variant="light"
                  className="h-full overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-lg"
                >
              <div className="relative aspect-[16/10] w-full bg-[#03103D] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#03103D]/85 backdrop-blur-sm border border-white/15 px-3 py-1 text-xs font-semibold text-white">
                  {product.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0047FF]">
                      {product.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#03103D] leading-snug">
                    {product.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5B6785] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.specs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-md bg-[#F4F7FC] border border-[#DCE3F2] px-2.5 py-1 text-xs font-medium text-[#03103D]"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2.5">
                  {product.demoUrl && (
                    <Button
                      href={product.demoUrl}
                      external
                      variant="primary"
                      size="md"
                      fullWidth
                    >
                      View Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    href={`/contact?product=${encodeURIComponent(product.title)}`}
                    variant={product.demoUrl ? "outline-light" : "secondary"}
                    size="md"
                    fullWidth
                  >
                    Request Product Demo
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
                </Card>
              </ScrollReveal>
            </ScrollFloat>
          ))}
        </div>
      </div>
    </section>
  );
}
