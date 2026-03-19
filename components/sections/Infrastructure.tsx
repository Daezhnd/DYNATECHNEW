"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { title: "Electric Substation",  sub: "30 MVA — High & Medium Voltage" },
  { title: "Natural Gas",          sub: "Industrial grade pipeline supply" },
  { title: "Fiber Optic Telecom",  sub: "Enterprise-grade connectivity" },
  { title: "Water & Sewer",        sub: "Full industrial capacity" },
  { title: "Heavy-Duty Roads",     sub: "Internal industrial road network" },
  { title: "Rail Spur Access",     sub: "Direct freight rail connectivity" },
];

export default function Infrastructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef     = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLImageElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Pin the section ── */
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      });

      /* ── Background parallax — use same trigger range as original ── */
      gsap.to(bgRef.current, {
        y: -82,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(orbLayerRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(nearLayerRef.current, {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── Infra items — set initial state then animate on enter ── */
      gsap.set(".infra-item", { y: 30, opacity: 0 });

      ScrollTrigger.create({
        trigger: ".infra-item",
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(".infra-item", {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="infra" ref={sectionRef} className="relative section-shell section-fade-top section-fade-bottom vignette" style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as React.CSSProperties}>
      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-warm w-[450px] h-[450px] top-[5%] right-[5%] opacity-40" />
        <div className="orb orb-gold w-[350px] h-[350px] bottom-[10%] left-[10%] opacity-30" />
      </div>

      <span
        className="absolute top-[8%] right-[-4%] text-[clamp(5rem,13vw,13rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1]"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.03)" }}
        aria-hidden
      >
        POWER
      </span>

      {/* Pinned wrapper */}
      <div ref={pinRef} className="infra-pin min-h-screen flex flex-col justify-center px-6 lg:px-[7vw] relative overflow-hidden">
        {/* BG image with parallax */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={bgRef}
            src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1600&q=80"
            alt="Infrastructure"
            className="w-full h-full object-cover opacity-30 will-change-transform"
          />
          <div className="absolute inset-0 bg-dark-900/80" />
        </div>
        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="light-sweep" style={{ animationDuration: "10.5s", animationDelay: "2.2s" }} />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          <p className="eyebrow mb-4">Infrastructure</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] max-w-[600px] mb-16">
            Everything you need, <em className="italic text-gold">already in place</em>
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-0">
            {items.map((item, i) => (
              <div
                key={i}
                className={`infra-item p-8 border-b border-white/[.06] ${
                  i % 3 !== 0 ? "border-l border-white/[.06]" : ""
                } ${i >= 3 ? "border-b-0" : ""}`}
              >
                <strong className="block font-serif text-xl text-cream mb-1">{item.title}</strong>
                <span className="text-sm text-gray-400">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
