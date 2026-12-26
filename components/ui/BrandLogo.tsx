import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  theme?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  theme = "dark",
  showTagline = false,
  className,
}: BrandLogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <div className="relative h-9 w-9 lg:h-10 lg:w-10 rounded-full lg:rounded-xl bg-white p-1 shadow-sm overflow-hidden shrink-0">
        <Image
          src="/images/longtech-logo.jpg"
          alt={`${SITE_CONFIG.brandName} logo`}
          fill
          className="object-contain p-0.5"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-extrabold tracking-tight text-lg sm:text-xl uppercase",
            theme === "dark" ? "text-white" : "text-[#03103D]"
          )}
        >
          {SITE_CONFIG.brandName}
        </span>
        {showTagline && (
          <span
            className={cn(
              "text-[10px] font-semibold tracking-[0.2em] uppercase mt-1",
              theme === "dark" ? "text-white/70" : "text-[#5B6785]"
            )}
          >
            {SITE_CONFIG.brandTagline}
          </span>
        )}
      </div>
    </div>
  );
}
