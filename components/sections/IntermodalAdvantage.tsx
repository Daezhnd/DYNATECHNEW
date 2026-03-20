"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { intermodalFeatures } from "@/lib/siteContent";

gsap.registerPlugin(ScrollTrigger);

const featureImages = [
  "/reference-frames/industrial-english.jpg",
  "/reference-frames/phase-2.jpg",
  "/reference-frames/residential.jpg",
  "/reference-frames/industrial-spanish.jpg",
  "/reference-frames/phase-2.jpg",
] as const;

export default function IntermodalAdvantage() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const kmRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* --- Pin the section --- */
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=120%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      });

      /* --- Parallax background --- */
      gsap.to(bgRef.current, {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Parallax orb layer --- */
      gsap.to(orbLayerRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Near layer parallax --- */
      gsap.to(nearLayerRef.current, {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Left side: KM counter reveal --- */
      if (kmRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top 60%",
            once: true,
          },
        });

        tl.fromTo(
          kmRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );

        /* Animate counter from 0 to 1 */
        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: 1,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `~${counter.val.toFixed(1)}`;
              }
            },
          },
          "<0.2"
        );
      }

      /* --- Right side: staggered feature reveals --- */
      gsap.set(".intermodal-feat", { y: 44, opacity: 0 });
      ScrollTrigger.create({
        trigger: featuresRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(".intermodal-feat", {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.85,
            ease: "power3.out",
          });
        },
      });

      /* --- Bottom note fade --- */
      gsap.set(".intermodal-note", { opacity: 0, y: 16 });
      ScrollTrigger.create({
        trigger: ".intermodal-note",
        start: "top 92%",
        once: true,
        onEnter: () => {
          gsap.to(".intermodal-note", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.6,
            ease: "power2.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="intermodal"
      ref={sectionRef}
      className="relative section-shell section-fade-top section-fade-bottom vignette"
      style={
        { "--fade-from": "#080b10", "--fade-to": "#080b10" } as React.CSSProperties
      }
    >
      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-blue w-[520px] h-[520px] top-[6%] right-[-6%] opacity-35" />
        <div className="orb orb-gold w-[400px] h-[400px] bottom-[8%] left-[-4%] opacity-25" />
        <div className="orb orb-warm w-[300px] h-[300px] top-[50%] left-[30%] opacity-15" />
      </div>

      {/* Background outline text */}
      <span
        className="absolute top-[12%] left-[-2%] text-[clamp(5rem,14vw,15rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] whitespace-nowrap"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.03)" }}
        aria-hidden="true"
      >
        INTERMODAL
      </span>

      {/* Pinned viewport */}
      <div
        ref={pinRef}
        className="min-h-screen flex flex-col justify-center px-6 lg:px-[7vw] relative overflow-hidden"
      >
        {/* Parallax background image + overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={bgRef}
            src="/reference-frames/industrial-english.jpg"
            alt="Intermodal logistics"
            className="w-full h-[120%] object-cover opacity-20 will-change-transform"
          />
          <div className="absolute inset-0 bg-dark-900/85" />
        </div>

        {/* Light sweep layer */}
        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div
            className="light-sweep"
            style={{ animationDuration: "12s", animationDelay: "1.8s" }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          {/* Eyebrow */}
          <p className="eyebrow mb-4">Intermodal Advantage</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] max-w-[640px] mb-20">
            <em className="italic text-gold">Intermodal connectivity</em>{" "}
            at your doorstep
          </h2>

          {/* Two-column layout: counter left, features right */}
            <div className="relative grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-20 items-start">
            {/* Decorative connection map between columns */}
            <svg
              className="hidden lg:block absolute top-0 left-1/2 -translate-x-[60%] h-full w-[120px] pointer-events-none select-none"
              viewBox="0 0 120 500"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              {/* Vertical spine */}
              <line x1="40" y1="20" x2="40" y2="480" stroke="#c9a84c" strokeWidth="1" opacity="0.09" />
              {/* Nodes + horizontal connectors */}
              {[60, 140, 220, 300, 380].map((cy, i) => (
                <g key={i}>
                  <circle cx="40" cy={cy} r="4" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.10" />
                  <circle cx="40" cy={cy} r="1.5" fill="#c9a84c" opacity="0.12" />
                  <line x1="44" y1={cy} x2="110" y2={cy} stroke="#c9a84c" strokeWidth="0.7" opacity="0.07" strokeDasharray="4 3" />
                </g>
              ))}
            </svg>
            {/* LEFT — Distance counter */}
            <div ref={kmRef} className="opacity-0">
              {/* Decorative gauge arc behind counter */}
              <div className="relative">
                <svg
                  viewBox="0 0 300 300"
                  className="absolute -top-16 -left-12 w-[300px] h-[300px] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="130"
                    fill="none"
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                    strokeDasharray="817.5 272.5"
                    strokeDashoffset="136"
                    strokeLinecap="round"
                    opacity="0.11"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="110"
                    fill="none"
                    stroke="#c9a84c"
                    strokeWidth="0.8"
                    strokeDasharray="518 174"
                    strokeDashoffset="87"
                    strokeLinecap="round"
                    opacity="0.07"
                  />
                  {/* Tick marks around the arc */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 - 90) * (Math.PI / 180);
                    const x1 = 150 + 140 * Math.cos(angle);
                    const y1 = 150 + 140 * Math.sin(angle);
                    const x2 = 150 + 146 * Math.cos(angle);
                    const y2 = 150 + 146 * Math.sin(angle);
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#c9a84c"
                        strokeWidth="1"
                        opacity="0.08"
                      />
                    );
                  })}
                </svg>
              </div>
              <div className="flex items-baseline gap-3 mb-6">
                <span
                  ref={counterRef}
                  className="font-serif text-[clamp(4.5rem,10vw,8rem)] text-gold leading-none tracking-tight"
                >
                  ~0.0
                </span>
                <span className="text-[clamp(1.5rem,3vw,2.5rem)] font-serif text-cream/60 uppercase tracking-[.15em]">
                  km
                </span>
              </div>
              <div className="w-16 h-[2px] bg-gold/40 mb-6" />
              <div className="mb-8 max-w-[420px] border-t border-white/[0.08] pt-5">
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-gold/70 mb-2">
                      Rail adjacency
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Immediate proximity for faster handoff between truck and rail.
                    </p>
                  </div>
                  <div className="border-l border-white/[0.06] pl-5">
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-gold/70 mb-2">
                      Multimodal fit
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Useful for import, export and regional distribution programs.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-base text-gray-300 leading-relaxed max-w-[380px]">
                Distance from Dynatech Sur to the intermodal station&mdash;one
                of the closest industrial park-to-rail connections in the
                Hermosillo industrial corridor.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mt-4 max-w-[360px]">
                Strategic proximity that unlocks multimodal freight movement,
                cross-border trade corridors, and accelerated supply chain
                velocity.
              </p>
            </div>

            {/* RIGHT — Feature grid */}
            <div ref={featuresRef} className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
              {intermodalFeatures.map((item, i) => (
                <div
                  key={i}
                  className="intermodal-feat group relative overflow-hidden pl-6"
                >
                  <div className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-gold/45 to-transparent" />
                  <div className="absolute inset-y-2 right-0 w-[32%] overflow-hidden pointer-events-none">
                    <img
                      src={featureImages[i]}
                      alt=""
                      className="h-full w-full object-cover opacity-[0.14] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-dark-900/15 via-dark-900/50 to-dark-900" />
                  </div>
                  <svg
                    className="absolute right-4 top-4 h-16 w-16 pointer-events-none text-gold/15"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="46" cy="18" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="32" cy="46" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M22 18H42M20 21L29 42M44 21L35 42" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
                  </svg>
                  {/* Gold serif number as visual marker */}
                  <span className="relative block font-serif text-[2rem] text-gold/50 leading-none mb-3 transition-colors duration-300 group-hover:text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative w-8 h-[1px] bg-gold/20 mb-4 transition-all duration-500 group-hover:w-12 group-hover:bg-gold/40" />
                  <strong className="relative block font-serif text-lg text-cream mb-2 max-w-[220px]">
                    {item.title}
                  </strong>
                  <span className="relative text-sm text-gray-400 leading-relaxed block max-w-[240px]">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative rail tracks at bottom */}
          <svg
            className="absolute bottom-6 left-0 w-full h-[30px] pointer-events-none select-none"
            viewBox="0 0 1400 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Two parallel rails */}
            <line x1="0" y1="10" x2="1400" y2="10" stroke="#c9a84c" strokeWidth="1.2" opacity="0.04" />
            <line x1="0" y1="20" x2="1400" y2="20" stroke="#c9a84c" strokeWidth="1.2" opacity="0.04" />
            {/* Cross-ties */}
            {[...Array(70)].map((_, i) => (
              <line
                key={i}
                x1={i * 20 + 10}
                y1="8"
                x2={i * 20 + 10}
                y2="22"
                stroke="#c9a84c"
                strokeWidth="0.8"
                opacity="0.04"
              />
            ))}
          </svg>

          {/* Client note */}
          <p className="intermodal-note text-xs text-gray-600 italic mt-14 max-w-[520px] opacity-0">
            * Requerimos más información de la estación intermodal. Esta sección
            puede crecer y volverse una de las más fuertes del sitio.
          </p>
        </div>
      </div>
    </section>
  );
}
