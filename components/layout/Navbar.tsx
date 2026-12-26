"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClose = useCallback(() => {
    setMobileOpen(false);
  }, []);

  return (
    <>
      <header className="sticky top-2.5 lg:top-0 z-30 mx-3 lg:mx-0 rounded-full lg:rounded-none bg-[#03103D]/95 backdrop-blur-md border border-white/15 lg:border-x-0 lg:border-t-0 lg:border-b lg:border-white/12 shadow-lg shadow-[#03103D]/40 lg:shadow-none transition-all">
        <div className="mx-auto max-w-7xl px-3.5 sm:px-5 lg:px-8 h-14 sm:h-16 lg:h-18 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          <Link href="/" className="shrink-0 min-w-0">
            <BrandLogo theme="dark" />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#93C5FD] bg-white/10"
                      : "text-white/80 hover:text-white hover:bg-white/8"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button href="/contact" variant="primary" size="md">
              {SITE_CONFIG.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-full bg-white/10 text-white/90 hover:text-white hover:bg-white/15 transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={handleClose} />
    </>
  );
}
