"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";

export function PageLoader() {
  const pathname = usePathname();
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setInitialLoading(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {initialLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03103D] text-white"
            aria-label="Loading site"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="relative flex items-center justify-center">
                <div className="h-14 w-14 rounded-2xl bg-[#0047FF] flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-[#0047FF]/45">
                  LT
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.1, ease: "linear" }}
                  className="absolute -inset-2 rounded-3xl border-2 border-white/15 border-t-[#60A5FA]"
                />
              </div>
              <span className="text-sm font-semibold tracking-widest uppercase text-white/80">
                {SITE_CONFIG.brandName}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!initialLoading && (
        <motion.div
          key={pathname}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
          className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-[#0047FF] via-[#60A5FA] to-[#0047FF] pointer-events-none"
        />
      )}
    </>
  );
}
