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
  demoUrl?: string;
  featured: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    slug: "harbourcrest-hotel-platform",
    title: "Harbourcrest Hotel Platform",
    category: "Web Platform",
    shortDescription:
      "Bespoke hospitality and room-booking web experience for Port Harcourt's Harbourcrest Hotel, featuring editorial serif typography, curated room galleries, and instant stay reservation flows.",
    specs: ["Hospitality UI", "Room Booking Flow", "Responsive Mac & Mobile"],
    badge: "Featured",
    image: "/images/mockup-harbourcrest.jpg",
    imageAlt: "MacBook Pro and iPhone displaying Harbourcrest Hotel website",
    demoUrl: "https://hotellongtech.vercel.app/",
    featured: true,
  },
  {
    id: "prod-2",
    slug: "cartnest-ecommerce-storefront",
    title: "CartNest E-Commerce Storefront",
    category: "Commerce",
    shortDescription:
      "Multi-department Nigerian e-commerce platform priced in Naira, featuring live category search, promotional discount badges, saved wishlists, and responsive cart checkout.",
    specs: ["Prices in Naira", "Department Filtering", "Wishlist & Cart"],
    badge: "Popular",
    image: "/images/mockup-cartnest.jpg",
    imageAlt: "MacBook Pro and iPhone displaying CartNest E-Commerce Storefront",
    demoUrl: "https://e-commerce-shop-topaz.vercel.app/",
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
