import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/PageHeader";
import { ProductsCatalog } from "@/components/products/ProductsCatalog";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse our modular web platforms, digital storefronts, client portals, and mobile-first product showcases.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Showcase"
        title="Modular Digital Products & Platforms"
        description="Filter by category to preview our responsive web, commerce, SaaS, and mobile solutions."
      />
      <ProductsCatalog />
      <FinalCTA />
    </>
  );
}
