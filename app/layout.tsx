import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageLoader } from "@/components/ui/PageLoader";
import {
  FloatingScrollTop,
  ScrollProgressBar,
} from "@/components/ui/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Production-ready digital agency and product engineering website built with Next.js, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#03103D] text-[#03103D] overflow-x-clip">
        <PageLoader />
        <ScrollProgressBar />
        <Navbar />
        <main className="flex-1 bg-white overflow-x-clip">{children}</main>
        <Footer />
        <FloatingScrollTop />
      </body>
    </html>
  );
}
