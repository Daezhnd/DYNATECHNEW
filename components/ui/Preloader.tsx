"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import BrandLogo from "@/components/ui/BrandLogo";

export default function Preloader() {
  const wrapRef  = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate() {
        if (countRef.current) countRef.current.textContent = Math.round(obj.val).toString();
        if (barRef.current)   barRef.current.style.width = obj.val + "%";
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
      className="fixed inset-0 z-[9999] bg-dark-900 flex flex-col items-center justify-center"
    >
      <BrandLogo
        className="mb-8 scale-[1.08]"
        iconClassName="w-[4.2rem]"
        wordmarkClassName="translate-y-[2px]"
      />
      <div className="relative mb-8">
        <span ref={countRef} className="font-serif text-6xl text-cream tabular-nums">0</span>
        <span className="font-serif text-xl text-gold ml-1">%</span>
      </div>
      <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
        <div ref={barRef} className="absolute inset-y-0 left-0 bg-gold" style={{ width: "0%" }} />
      </div>
      <span className="mt-6 font-serif text-[.7rem] tracking-[.4em] text-gold/60 uppercase">Hermosillo, Sonora</span>
    </div>
  );
}
