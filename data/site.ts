export const SITE_CONFIG = {
  brandName: "Longtech",
  brandTagline: "Software Company",
  email: "longtech35@gmail.com",
  phone: "+2348077336159",
  secondaryPhone: "+2348084450234",
  location: "Nigeria",
  instagramUrl: "https://www.instagram.com/long.tech/",
  instagramHandle: "@long.tech",
  ctaPrimary: "Start a Project",
  ctaSecondary: "Explore Products",
  copyrightYear: "2026",
} as const;

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "Zap" | "ShieldCheck" | "Layers" | "Smartphone" | "BarChart3" | "Headphones";
}

export const FEATURES: FeatureItem[] = [
  {
    id: "performance",
    title: "Speed-First Architecture",
    description:
      "Engineered with modern Next.js rendering, optimized media assets, and clean code for rapid page loads.",
    iconName: "Zap",
  },
  {
    id: "responsive",
    title: "Intentional Mobile UX",
    description:
      "Every layout adapts cleanly across desktop, tablet, and mobile viewports without horizontal overflow.",
    iconName: "Smartphone",
  },
  {
    id: "scalable",
    title: "Modular Design System",
    description:
      "Reusable UI primitives and consistent tokens make expanding new pages and products effortless.",
    iconName: "Layers",
  },
  {
    id: "security",
    title: "Production Reliability",
    description:
      "Type-safe components, validated forms, and semantic markup built to enterprise standards.",
    iconName: "ShieldCheck",
  },
  {
    id: "conversion",
    title: "Conversion-Focused Flows",
    description:
      "Clear visual hierarchy, structured pricing comparisons, and purposeful calls to action.",
    iconName: "BarChart3",
  },
  {
    id: "support",
    title: "Dedicated Ongoing Care",
    description:
      "Structured post-launch maintenance, documentation, and iterative enhancements for your team.",
    iconName: "Headphones",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  category: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-engineering",
    category: "Core Service 01",
    title: "Custom Web Applications",
    summary:
      "End-to-end architecture and frontend engineering for high-growth Nigerian and global businesses.",
    deliverables: [
      "Responsive multi-page Next.js architecture",
      "Custom design system & component library",
      "Performance & SEO technical foundation",
      "Analytics & conversion tracking setup",
    ],
  },
  {
    id: "product-ui",
    category: "Core Service 02",
    title: "UI/UX & Product Design",
    summary:
      "User-centered interfaces spanning desktop dashboards, marketing sites, and mobile screens.",
    deliverables: [
      "Wireframes & interactive prototypes",
      "Desktop, tablet & mobile layout systems",
      "Accessible color & typography tokens",
      "Component handoff & documentation",
    ],
  },
  {
    id: "ecommerce-systems",
    category: "Core Service 03",
    title: "Digital Commerce & Portals",
    summary:
      "Structured product showcases, catalog filtering, and streamlined checkout or inquiry flows.",
    deliverables: [
      "High-ratio product gallery previews",
      "Category & specification organization",
      "Validated inquiry & order workflows",
      "CMS / backend API integration readiness",
    ],
  },
  {
    id: "optimization",
    category: "Core Service 04",
    title: "Optimization & Maintenance",
    summary:
      "Continuous performance tuning, security updates, and feature iterations after launch.",
    deliverables: [
      "Core Web Vitals & bundle optimization",
      "Accessibility & cross-browser audits",
      "Scheduled updates & technical support",
      "Structured roadmap planning",
    ],
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "Longtech rebuilt our entire web platform ahead of schedule. Page load speed improved dramatically, and our inbound demo requests doubled within the first month.",
    author: "Chinedu Okafor",
    role: "Founder & CEO",
    company: "ZestPay Solutions, Lagos",
  },
  {
    id: "t-2",
    quote:
      "From mobile responsiveness to clean pricing presentation, the attention to detail was unmatched. Their team communicated clearly at every milestone.",
    author: "Amina Bello",
    role: "Operations Director",
    company: "Kano AgroTrade Ltd, Abuja",
  },
  {
    id: "t-3",
    quote:
      "We needed a modern property showcase that worked seamlessly on smartphones for our clients. Longtech delivered a fast, reliable site that looks world-class.",
    author: "Tunde Adeyemi",
    role: "Managing Partner",
    company: "Vantage Crest Realty, Lagos",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Can packages be customized for our specific business needs?",
    answer:
      "Yes. While Starter, Professional, and Enterprise cover most requirements, we tailor page counts, custom integrations, and timelines during our discovery call.",
  },
  {
    id: "faq-2",
    question: "What is included in each service package?",
    answer:
      "Every package includes responsive design across desktop, tablet, and mobile, foundational SEO setup, performance optimization, and a dedicated post-launch support window.",
  },
  {
    id: "faq-3",
    question: "How long does a typical multi-page web project take?",
    answer:
      "Starter websites typically launch within 1–2 weeks once content is ready, while Professional and Enterprise platforms follow a 3–6 week milestone schedule.",
  },
  {
    id: "faq-4",
    question: "How do we get started or request a demo?",
    answer:
      "Click Start a Project or visit our Contact page to submit your project details, or reach us directly via email at longtech35@gmail.com or +2348077336159.",
  },
];
