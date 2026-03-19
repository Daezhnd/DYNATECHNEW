"use client";

import { useRef, useCallback } from "react";

const brands = [
  "MAGNA", "FAURECIA", "MARTINREA", "FLEX-N-GATE",
  "GRUPO ANTOLÍN", "AMAZON", "PISA", "SCHNELLECKE",
];

export default function MarqueeBrands() {
  const doubled = [...brands, ...brands];
  const innerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = useCallback(() => {
    if (innerRef.current) {
      innerRef.current.style.animationPlayState = "paused";
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (innerRef.current) {
      innerRef.current.style.animationPlayState = "running";
    }
  }, []);

  return (
    <section className="relative py-14 border-y border-white/[.04] overflow-hidden section-shell">
      {/* Glow separators */}
      <div className="glow-separator absolute top-0 left-0 right-0" />
      <div className="glow-separator absolute bottom-0 left-0 right-0" />
      <div
        className="overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={innerRef}
          className="marquee-inner flex items-center whitespace-nowrap"
        >
          {doubled.map((b, i) => (
            <span
              key={i}
              className="mx-[clamp(20px,4vw,56px)] font-serif text-[clamp(.8rem,1.5vw,1.1rem)] tracking-[.25em] text-white/25 hover:text-gold/70 transition-colors uppercase cursor-default"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
      <p className="text-center text-[.7rem] text-gray-600 mt-5 tracking-widest uppercase">
        Leading global manufacturers within our ecosystem
      </p>
    </section>
  );
}
