"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useIsDesktop } from "@/components/ui/ScrollReveal";
import { SITE_CONFIG } from "@/data/site";

export function Hero() {
  const isDesktop = useIsDesktop();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const floatY = useSpring(rawY, { stiffness: 110, damping: 24 });

  return (
    <section
      ref={heroRef}
      className="bg-hero-grid text-white relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
     
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium text-white/90 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span>{SITE_CONFIG.brandTagline}</span>
          </div>

          <h1 className="text-[2.1rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] break-words">
            Engineering{" "}
            <span className="text-[#60A5FA]">High-Converting</span> Digital
            Products &amp; Web{" "}
            <span className="text-[#60A5FA]">Experiences</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg lg:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed">
            We design and build fast, responsive websites, product showcases,
            and scalable web applications tailored for ambitious modern teams.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {SITE_CONFIG.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/products"
              variant="outline-dark"
              size="lg"
              className="w-full sm:w-auto"
            >
              {SITE_CONFIG.ctaSecondary}
            </Button>
          </div>
        </motion.div>

        <motion.div
          style={isDesktop ? { y: floatY } : undefined}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 sm:mt-16 max-w-5xl mx-auto"
        >
          <motion.div
            animate={isDesktop ? { y: [0, -8, 0] } : undefined}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="rounded-2xl border border-white/15 bg-[#081B5B]/80 p-2 sm:p-3 shadow-card-dark"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#03103D]">
              <Image
                src="/images/hero-devices.jpg"
                alt="MacBook Pro and iPhone displaying digital platform interface"
                fill
                priority
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
