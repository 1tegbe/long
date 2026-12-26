"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const CATEGORIES: ("All" | ProductItem["category"])[] = [
  "All",
  "Web Platform",
  "Commerce",
  "SaaS",
  "Mobile App",
];

export function ProductsCatalog() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProductItem["category"]
  >("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F7FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer",
                  isActive
                    ? "bg-[#0047FF] text-white shadow-sm"
                    : "bg-white text-[#5B6785] border border-[#DCE3F2] hover:text-[#03103D]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((product) => (
            <Card
              key={product.id}
              variant="light"
              className="overflow-hidden flex flex-col hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full bg-[#03103D]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#03103D]/85 border border-white/15 px-3 py-1 text-xs font-semibold text-white">
                  {product.category}
                </span>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0047FF]">
                    {product.badge}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold text-[#03103D]">
                    {product.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#5B6785] leading-relaxed">
                    {product.shortDescription}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {product.specs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-md bg-[#F4F7FC] border border-[#DCE3F2] px-3 py-1 text-xs font-medium text-[#03103D]"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  {product.demoUrl && (
                    <Button
                      href={product.demoUrl}
                      external
                      variant="primary"
                      size="lg"
                      fullWidth
                    >
                      View Live Demo
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    href={`/contact?product=${encodeURIComponent(product.title)}`}
                    variant={product.demoUrl ? "outline-light" : "primary"}
                    size="lg"
                    fullWidth
                  >
                    Inquire About This Product
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
