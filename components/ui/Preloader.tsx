"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLanguage } from "@/components/providers/LanguageProvider";
import BrandLogo from "@/components/ui/BrandLogo";
import { getBrand } from "@/lib/brand";
import type { Language } from "@/lib/i18n";

const copyByLanguage = {
  en: {
    city: "Hermosillo, Sonora",
  },
  es: {
    city: "Hermosillo, Sonora",
  },
} as const satisfies Record<Language, { city: string }>;

export default function Preloader() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const brand = getBrand(language);
  const copy = copyByLanguage[language];

  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate() {
        if (countRef.current) countRef.current.textContent = Math.round(obj.val).toString();
        if (barRef.current) barRef.current.style.width = `${obj.val}%`;
      },
      onComplete() {
        gsap.to(wrapRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: "power3.inOut",
          delay: 0.15,
          onComplete: () => {
            if (wrapRef.current) wrapRef.current.style.display = "none";
          },
        });
      },
    });
  }, []);

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-dark-900"
    >
      <BrandLogo
        className="mb-4 scale-[1.08]"
        iconClassName="w-[5.9rem] sm:w-[6.6rem]"
      />
      <div className="mb-8 text-center">
        <p className="font-serif text-[1.65rem] text-cream sm:text-[2rem]">
          {brand.shortName}
        </p>
        <p className="mt-1 text-[.72rem] uppercase tracking-[.32em] text-gold/70">
          {brand.descriptor}
        </p>
      </div>
      <div className="relative mb-8">
        <span ref={countRef} className="font-serif text-6xl text-cream tabular-nums">
          0
        </span>
        <span className="ml-1 font-serif text-xl text-gold">%</span>
      </div>
      <div className="relative h-[1px] w-48 overflow-hidden bg-white/10">
        <div ref={barRef} className="absolute inset-y-0 left-0 bg-gold" style={{ width: "0%" }} />
      </div>
      <span className="mt-6 font-serif text-[.7rem] uppercase tracking-[.4em] text-gold/60">
        {copy.city}
      </span>
    </div>
  );
}
