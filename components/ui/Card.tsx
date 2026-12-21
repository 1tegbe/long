import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "light" | "muted" | "dark";
  className?: string;
}

export function Card({ children, variant = "light", className }: CardProps) {
  const variantStyles = {
    light: "bg-white border border-[#DCE3F2] text-[#03103D] shadow-card-light",
    muted: "bg-[#F4F7FC] border border-[#DCE3F2] text-[#03103D]",
    dark: "bg-[#081B5B] border border-white/15 text-white shadow-card-dark",
  };

  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-200",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
