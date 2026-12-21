export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  category: "Web Platform" | "Commerce" | "Mobile App" | "SaaS";
  shortDescription: string;
  specs: string[];
  badge: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    slug: "longtech-agency-suite",
    title: "Longtech Agency Suite",
    category: "Web Platform",
    shortDescription:
      "A high-contrast corporate web platform with modular landing pages, structured product galleries, and conversion-ready lead capture.",
    specs: ["Next.js App Router", "Responsive Grid", "99+ Lighthouse Target"],
    badge: "Featured",
    image: "/images/mockup-agency-laptop.jpg",
    imageAlt: "MacBook Pro frontal mockup displaying Longtech Agency Suite",
    featured: true,
  },
  {
    id: "prod-2",
    slug: "longtech-commerce-pro",
    title: "Longtech Commerce Pro",
    category: "Commerce",
    shortDescription:
      "Conversion-focused digital storefront featuring consistent product ratios, specification cards, and streamlined inquiry and checkout workflows.",
    specs: ["Catalog Filtering", "Mobile-First Checkout", "SEO Structured"],
    badge: "Popular",
    image: "/images/mockup-commerce.jpg",
    imageAlt: "MacBook Pro and iPhone displaying Longtech Commerce Pro storefront",
    featured: true,
  },
  {
    id: "prod-3",
    slug: "pulseops-client-portal",
    title: "PulseOps Client Portal",
    category: "SaaS",
    shortDescription:
      "Clean light-and-dark hybrid workspace for tracking KPIs, project milestones, and team deliverables in real time.",
    specs: ["Role-Based Views", "Interactive Charts", "API Ready"],
    badge: "New",
    image: "/images/mockup-portal.jpg",
    imageAlt: "MacBook Pro displaying PulseOps Client Portal analytics dashboard",
    featured: true,
  },
  {
    id: "prod-4",
    slug: "swiftpay-mobile-ui",
    title: "SwiftPay Mobile UI",
    category: "Mobile App",
    shortDescription:
      "Intentional mobile-first application interface engineered for fast thumb navigation, clear typography, and offline resilience.",
    specs: ["iOS & Android Ready", "Touch Optimized", "Design Tokens"],
    badge: "Mobile",
    image: "/images/mockup-iphone.jpg",
    imageAlt: "iPhone Pro displaying SwiftPay Mobile UI",
    featured: false,
  },
];
