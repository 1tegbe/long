import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#03103D] text-white border-t border-white/12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo theme="dark" showTagline />
            </Link>
            <p className="text-sm text-white/70 max-w-sm leading-relaxed">
              Designing and engineering high-converting digital products,
              modern websites, and scalable software solutions.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-white/75">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#60A5FA] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#60A5FA] shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.secondaryPhone}`}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.secondaryPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#60A5FA] shrink-0" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 text-[#60A5FA] shrink-0" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-[#93C5FD] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} Software
            Company. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Longtech Instagram"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#60A5FA]" />
              <span>Instagram</span>
            </a>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
