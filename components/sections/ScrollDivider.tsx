"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollDivider() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!leftRef.current || !rightRef.current) return;

    const ctx = gsap.context(() => {
      // Horizontal scroll translations
      gsap.to(leftRef.current, {
        x: -300,
        ease: "none",
        scrollTrigger: {
          trigger: ".scroll-divider",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to(rightRef.current, {
        x: 300,
        ease: "none",
        scrollTrigger: {
          trigger: ".scroll-divider",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Skew on velocity
      ScrollTrigger.create({
        trigger: ".scroll-divider",
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const vel = self.getVelocity();
          const skew =
            Math.min(Math.abs(vel) / 400, 5) * Math.sign(vel);
          gsap.to([leftRef.current, rightRef.current], {
            skewX: skew,
            duration: 0.3,
            overwrite: true,
          });
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="scroll-divider relative overflow-hidden py-10 bg-dark-800 border-y border-white/[.03] section-shell">
      {/* Glow separators */}
      <div className="glow-separator absolute top-0 left-0 right-0" />
      <div className="glow-separator absolute bottom-0 left-0 right-0" />
      <div
        ref={leftRef}
        className="whitespace-nowrap font-serif text-[clamp(2.5rem,6vw,5rem)] text-transparent leading-none mb-4"
        style={{ WebkitTextStroke: "1px rgba(201,168,76,.12)" }}
      >
        STRATEGIC INDUSTRIAL DEVELOPMENT &nbsp;&bull;&nbsp; HERMOSILLO SONORA &nbsp;&bull;&nbsp; WORLD-CLASS INFRASTRUCTURE &nbsp;&bull;&nbsp; STRATEGIC INDUSTRIAL DEVELOPMENT &nbsp;&bull;&nbsp; HERMOSILLO SONORA &nbsp;&bull;&nbsp; WORLD-CLASS INFRASTRUCTURE &nbsp;&bull;&nbsp;
      </div>
      <div
        ref={rightRef}
        className="whitespace-nowrap font-serif text-[clamp(2.5rem,6vw,5rem)] text-transparent leading-none"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.04)" }}
      >
        467 HECTARES &nbsp;&bull;&nbsp; AUTOMOTIVE CORRIDOR &nbsp;&bull;&nbsp; NORTHERN MEXICO &nbsp;&bull;&nbsp; RAIL &amp; HIGHWAY ACCESS &nbsp;&bull;&nbsp; 467 HECTARES &nbsp;&bull;&nbsp; AUTOMOTIVE CORRIDOR &nbsp;&bull;&nbsp; NORTHERN MEXICO &nbsp;&bull;&nbsp; RAIL &amp; HIGHWAY ACCESS &nbsp;&bull;&nbsp;
      </div>
    </div>
  );
}
