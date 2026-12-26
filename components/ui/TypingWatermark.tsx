"use client";

import { useEffect, useState } from "react";

const PHRASES = ["LONGTECH", "LONGTECH SOFTWARE", "LONGTECH DIGITAL"];

export function TypingWatermark() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = PHRASES[phraseIndex] ?? PHRASES[0];

    let delay = isDeleting ? 55 : 95;
    if (!isDeleting && charIndex === current.length) {
      delay = 1600;
    } else if (isDeleting && charIndex === 0) {
      delay = 350;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setCharIndex((prev) => prev + 1);
      } else if (!isDeleting && charIndex === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const displayText = (PHRASES[phraseIndex] ?? PHRASES[0]).slice(0, charIndex);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 top-10 sm:top-14 flex justify-center overflow-hidden px-3 z-0"
    >
      <p className="max-w-full truncate text-[2.25rem] sm:text-[6rem] lg:text-[9rem] font-black tracking-tighter uppercase whitespace-nowrap text-white/[0.045] leading-none">
        {displayText}
        <span className="inline-block w-[3px] sm:w-[5px] h-[0.8em] bg-[#60A5FA]/35 ml-1.5 align-middle animate-pulse" />
      </p>
    </div>
  );
}
