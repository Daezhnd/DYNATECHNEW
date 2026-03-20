"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { whyDynatechCards } from "@/lib/siteContent";

gsap.registerPlugin(ScrollTrigger);

/* ── Per-card background patterns (right-side decorative accents) ── */
const cardPatterns: Record<string, React.ReactNode> = {
  "01": (
    /* Blueprint / technical grid */
    <svg
      className="absolute right-0 top-0 h-full w-[55%] opacity-[0.035] pointer-events-none"
      style={{ transform: "rotate(3deg) translateX(8%)" }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="grid01" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#c9a84c" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid01)" />
    </svg>
  ),
  "02": (
    /* Radial gradient glow — gold tones */
    <div
      className="absolute right-0 top-1/2 -translate-y-1/2 w-[50%] h-[120%] pointer-events-none opacity-[0.07]"
      style={{
        background:
          "radial-gradient(ellipse 70% 80% at 80% 50%, #c9a84c 0%, #b8943f 30%, transparent 70%)",
      }}
    />
  ),
  "03": (
    /* Diagonal hatching lines */
    <svg
      className="absolute right-0 top-0 h-full w-[50%] opacity-[0.03] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="hatch03" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="#c9a84c" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hatch03)" />
    </svg>
  ),
  "04": (
    /* Dot matrix pattern fading to the right */
    <svg
      className="absolute right-0 top-0 h-full w-[55%] opacity-[0.04] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="dots04" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#c9a84c" />
        </pattern>
        <linearGradient id="dotfade04" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="dotmask04">
          <rect width="100%" height="100%" fill="url(#dotfade04)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#dots04)" mask="url(#dotmask04)" />
    </svg>
  ),
};

const cardImages: Record<string, string> = {
  "01": "/reference-frames/industrial-spanish.jpg",
  "02": "/reference-frames/industrial-english.jpg",
  "03": "/reference-frames/phase-2.jpg",
  "04": "/reference-frames/residential.jpg",
};

/* ── Per-card inline SVG icons ── */
const cardIcons: Record<string, React.ReactNode> = {
  "01": (
    /* Abstract factory/building — 3 rectangles of different heights */
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <rect x="4" y="16" width="8" height="20" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <rect x="16" y="8" width="8" height="28" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <rect x="28" y="22" width="8" height="14" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
    </svg>
  ),
  "02": (
    /* Abstract network — 3 dots connected by lines */
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <line x1="10" y1="12" x2="30" y2="12" stroke="#c9a84c" strokeWidth="1" opacity="0.3" />
      <line x1="10" y1="12" x2="20" y2="32" stroke="#c9a84c" strokeWidth="1" opacity="0.3" />
      <line x1="30" y1="12" x2="20" y2="32" stroke="#c9a84c" strokeWidth="1" opacity="0.3" />
      <circle cx="10" cy="12" r="3" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <circle cx="30" cy="12" r="3" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <circle cx="20" cy="32" r="3" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
    </svg>
  ),
  "03": (
    /* Abstract growth chart — ascending bars */
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <rect x="4" y="28" width="6" height="8" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <rect x="13" y="20" width="6" height="16" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <rect x="22" y="14" width="6" height="22" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <rect x="31" y="6" width="6" height="30" rx="1" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
    </svg>
  ),
  "04": (
    /* Abstract expansion — outward arrows */
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      {/* Top-right arrow */}
      <line x1="22" y1="18" x2="34" y2="6" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <polyline points="28,6 34,6 34,12" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      {/* Bottom-left arrow */}
      <line x1="18" y1="22" x2="6" y2="34" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <polyline points="12,34 6,34 6,28" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      {/* Top-left arrow */}
      <line x1="18" y1="18" x2="6" y2="6" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <polyline points="12,6 6,6 6,12" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      {/* Bottom-right arrow */}
      <line x1="22" y1="22" x2="34" y2="34" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
      <polyline points="28,34 34,34 34,28" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.3" />
    </svg>
  ),
};

/* ── Decorative SVG line composition between header and cards ── */
function DecorativeLines() {
  return (
    <div className="why-decorative-lines mb-12 opacity-0">
      <svg
        width="320"
        height="32"
        viewBox="0 0 320 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="goldLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#c9a84c" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Longest line with circle accent */}
        <line x1="0" y1="8" x2="280" y2="8" stroke="url(#goldLineGrad)" strokeWidth="1" />
        <circle cx="284" cy="8" r="3" stroke="#c9a84c" strokeWidth="1" opacity="0.4" fill="none" />
        {/* Medium line */}
        <line x1="0" y1="16" x2="180" y2="16" stroke="url(#goldLineGrad)" strokeWidth="0.7" opacity="0.6" />
        {/* Short line */}
        <line x1="0" y1="24" x2="100" y2="24" stroke="url(#goldLineGrad)" strokeWidth="0.5" opacity="0.4" />
      </svg>
    </div>
  );
}

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Parallax layers ── */
      gsap.to(".why-parallax-img", {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: "#why",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".why-outline-text", {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: "#why",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".why-orb-layer", {
        y: -52,
        ease: "none",
        scrollTrigger: {
          trigger: "#why",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".why-near-layer", {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: "#why",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── Header reveal ── */
      gsap.from(".why-header-block", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".why-header-block",
          start: "top 85%",
          once: true,
        },
      });

      /* ── Animated header underline — draw-in from left ── */
      gsap.fromTo(
        ".why-header-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-header-block",
            start: "top 80%",
            once: true,
          },
        }
      );

      /* ── Decorative lines fade-in ── */
      gsap.to(".why-decorative-lines", {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".why-decorative-lines",
          start: "top 88%",
          once: true,
        },
      });

      /* ── Stacking cards ── */
      const cards = gsap.utils.toArray<HTMLElement>(".why-stack-card");

      // Entrance stagger
      cards.forEach((card, i) => {
        gsap.from(card, {
          y: 90,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            once: true,
          },
        });
      });

      // Gold accent line draw-in
      cards.forEach((card) => {
        const line = card.querySelector(".why-card-accent");
        if (!line) return;
        gsap.from(line, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Stack / compress as user scrolls past
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        ScrollTrigger.create({
          trigger: card,
          start: "top 18%",
          end: `+=${window.innerHeight * 0.5}`,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            gsap.set(card, {
              scale: 1 - p * 0.055,
              y: -(p * 18),
              opacity: 1 - p * 0.45,
              filter: `brightness(${1 - p * 0.35})`,
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden vignette section-shell section-fade-top section-fade-bottom"
      style={
        {
          "--fade-from": "#080b10",
          "--fade-to": "#0e1219",
        } as React.CSSProperties
      }
    >
      {/* ── Ambient orbs ── */}
      <div className="why-orb-layer absolute inset-0 pointer-events-none will-change-transform">
        <div className="orb orb-gold w-[550px] h-[550px] top-[8%] left-[55%] opacity-15" />
        <div className="orb orb-warm w-[320px] h-[320px] bottom-[12%] left-[10%] opacity-20" />
      </div>

      {/* ── Background image + gradient ── */}
      <div className="absolute inset-0">
        <img
          src="/reference-frames/phase-2.jpg"
          alt=""
          className="why-parallax-img w-full h-[130%] object-cover opacity-[0.08] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/95 via-dark-900/80 to-dark-900/95" />
      </div>

      {/* ── ADVANTAGE outline text ── */}
      <span
        className="why-outline-text absolute top-[6%] right-[-5%] text-[clamp(5rem,15vw,16rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] will-change-transform"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.025)" }}
        aria-hidden="true"
      >
        ADVANTAGE
      </span>

      {/* ── Light sweep ── */}
      <div className="why-near-layer absolute inset-0 pointer-events-none will-change-transform">
        <div
          className="light-sweep"
          style={{ animationDuration: "14s", animationDelay: "0.6s" }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full px-6 lg:px-[7vw] py-[clamp(100px,14vw,200px)]">
        <div className="max-w-[1100px] mx-auto">
          {/* Header */}
          <div className="why-header-block max-w-[640px] mb-16">
            <p className="eyebrow text-gold-light">Why Dynatech Sur</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] mb-5">
              Competitive advantages that define{" "}
              <em className="italic text-gold">the park</em>
            </h2>
            <p className="text-base text-gray-400 leading-relaxed max-w-[520px]">
              From diversified operations to strategic logistics positioning,
              Dynatech Sur delivers the infrastructure and scale modern industry
              demands.
            </p>

            {/* Animated horizontal rule — draws in from left on scroll */}
            <div
              className="why-header-rule mt-6 h-[2px] w-[200px] rounded-full origin-left"
              style={{
                background:
                  "linear-gradient(90deg, #c9a84c 0%, rgba(201,168,76,0.2) 100%)",
              }}
            />
          </div>

          {/* Decorative SVG line composition */}
          <DecorativeLines />

          {/* Stacking cards */}
          <div className="flex flex-col gap-5 max-w-[880px]">
            {whyDynatechCards.map((card) => (
              <div
                key={card.num}
                className="why-stack-card sticky top-[18%] flex gap-7 items-start border-t border-white/[.08] bg-gradient-to-r from-dark-900/96 via-dark-900/84 to-transparent py-10 md:py-12 will-change-transform overflow-hidden"
                style={{ transformOrigin: "center top" }}
              >
                {/* Gold accent line */}
                <div className="why-card-accent absolute left-0 top-[10%] bottom-[10%] w-[2px] bg-gradient-to-b from-gold/0 via-gold/40 to-gold/0 rounded-full" />

                {/* Per-card photo strip */}
                <div className="absolute inset-y-0 right-0 hidden w-[30%] overflow-hidden md:block">
                  <img
                    src={cardImages[card.num]}
                    alt=""
                    className="h-full w-full object-cover opacity-[0.2]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-dark-900/10 via-dark-900/30 to-dark-900" />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(201,168,76,0.08) 0%, rgba(201,168,76,0.02) 40%, transparent 100%)",
                    }}
                  />
                </div>

                {/* Per-card background pattern (right side) */}
                {cardPatterns[card.num]}

                {/* Inline SVG icon + large serif number */}
                <div className="flex flex-col items-center gap-1.5 shrink-0 -mt-1 pt-1">
                  {cardIcons[card.num]}
                  <span className="font-serif text-[3.5rem] md:text-[4.2rem] leading-none text-gold/[.18] select-none tracking-tight">
                    {card.num}
                  </span>
                </div>

                <div className="min-w-0 md:pr-[22%]">
                  <p className="text-[0.68rem] uppercase tracking-[0.26em] text-gold/55 mb-3">
                    Competitive Edge
                  </p>
                  <h3 className="font-serif text-[1.35rem] md:text-[1.85rem] text-white mb-3 leading-snug max-w-[560px]">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-[1rem] leading-relaxed text-gray-400 max-w-[560px]">
                    {card.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
