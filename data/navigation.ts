export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Pricing Packages", href: "/pricing" },
      { label: "Web Platforms", href: "/products" },
      { label: "Custom Engineering", href: "/services" },
      { label: "Request Quote", href: "/contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact Support", href: "/contact" },
      { label: "Book a Discovery Call", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];
