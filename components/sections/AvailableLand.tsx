"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lots = [
  {
    tag: "Available",
    area: "8,440 m\u00B2",
    sub: "Utilities ready \u00B7 Road access \u00B7 Build-to-suit",
    img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=80",
    featured: false,
  },
  {
    tag: "Featured",
    area: "25,000 m\u00B2",
    sub: "Utilities ready \u00B7 Rail access \u00B7 Expandable",
    img: "https://images.unsplash.com/photo-1590496793929-36417d3117de?w=600&q=80",
    featured: true,
  },
  {
    tag: "Available",
    area: "34,850 m\u00B2",
    sub: "Utilities ready \u00B7 Highway adjacent \u00B7 Large footprint",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80",
    featured: false,
  },
  {
    tag: "Premium",
    area: "100,000 m\u00B2",
    sub: "Full infrastructure \u00B7 Rail spur \u00B7 Multi-phase capable",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&q=80",
    featured: false,
  },
];

export default function AvailableLand() {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const setCardRef = useCallback((el: HTMLDivElement | null, i: number) => {
    cardsRef.current[i] = el;
  }, []);

  /* ── Horizontal scroll (desktop) + fade-in (mobile) ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      /* Desktop: horizontal scroll pinned section */
      mm.add("(min-width: 1025px)", () => {
        const landSection = sectionRef.current;
        const landH = horizontalRef.current;
        if (!landSection || !landH) return;

        gsap.to(landH, {
          x: () => -(landH.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: landSection,
            start: "top top",
            end: () => "+=" + (landH.scrollWidth - window.innerWidth),
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      /* Mobile: simple staggered fade-in */
      mm.add("(max-width: 1024px)", () => {
        gsap.fromTo(
          ".lot-card",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── 3D tilt on lot cards (desktop only) ── */
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth <= 1024) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];

    const handlers: { card: HTMLDivElement; move: (e: MouseEvent) => void; leave: () => void }[] = [];

    cards.forEach((card) => {
      const move = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        gsap.to(card, {
          rotateX,
          rotateY,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 800,
        });
      };

      const leave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.5)",
        });
      };

      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);
      handlers.push({ card, move, leave });
    });

    return () => {
      handlers.forEach(({ card, move, leave }) => {
        card.removeEventListener("mousemove", move);
        card.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return (
    <section id="land" ref={sectionRef} className="relative bg-dark-800 overflow-hidden section-shell section-fade-top section-fade-bottom" style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as React.CSSProperties}>
      {/* Ambient orbs */}
      <div className="orb orb-gold w-[500px] h-[500px] top-[30%] left-[-8%] opacity-30" />
      <div className="orb orb-blue w-[400px] h-[400px] top-[20%] right-[-5%] opacity-25" />
      {/* ── Desktop: horizontal scroll layout ── */}
      <div
        ref={horizontalRef}
        className="land-horizontal hidden lg:flex flex-row flex-nowrap"
      >
        {/* First panel: header */}
        <div className="w-screen h-screen flex-shrink-0 flex items-center px-6 lg:px-[7vw]">
          <div className="max-w-[560px]">
            <p className="eyebrow">Opportunities</p>
            <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-cream leading-[1.1] mb-6">
              Available <em className="italic text-gold">Land</em>
            </h2>
            <p className="text-base leading-relaxed text-gray-300 mb-10">
              Premium industrial lots ready for development. Each with full
              utility access and flexible build-to-suit options.
            </p>
            <div className="flex items-center gap-3 text-gray-400 text-sm tracking-wide">
              <span>Scroll to explore</span>
              <svg
                className="w-5 h-5 animate-pulse"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Lot card panels */}
        {lots.map((lot, i) => (
          <div
            key={i}
            className="w-[85vw] lg:w-[40vw] h-screen flex-shrink-0 flex items-center px-4"
          >
            <div
              ref={(el) => setCardRef(el, i)}
              className="lot-card bg-dark-900 overflow-hidden group relative w-full"
              style={{ willChange: "transform" }}
            >
              {lot.featured && (
                <div className="absolute top-4 right-[-32px] px-10 py-1 bg-gold text-dark-900 text-[.65rem] font-bold uppercase tracking-wider rotate-45 z-10">
                  Featured
                </div>
              )}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={lot.img}
                  alt={lot.area}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-gold">
                  {lot.tag}
                </span>
                <h3 className="font-serif text-3xl text-cream my-2">{lot.area}</h3>
                <p className="text-sm text-gray-500 mb-5 leading-relaxed">
                  {lot.sub}
                </p>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-gold hover:text-gold-light transition-colors tracking-wide"
                >
                  Request Info &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Mobile: vertical grid fallback ── */}
      <div className="lg:hidden py-[clamp(100px,14vw,180px)] px-6">
        <div className="max-w-[560px] mb-16">
          <p className="eyebrow">Opportunities</p>
          <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] text-cream leading-[1.1] mb-6">
            Available <em className="italic text-gold">Land</em>
          </h2>
          <p className="text-base leading-relaxed text-gray-300">
            Premium industrial lots ready for development. Each with full
            utility access and flexible build-to-suit options.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {lots.map((lot, i) => (
            <div
              key={i}
              className="lot-card bg-dark-900 overflow-hidden group relative opacity-0"
            >
              {lot.featured && (
                <div className="absolute top-4 right-[-32px] px-10 py-1 bg-gold text-dark-900 text-[.65rem] font-bold uppercase tracking-wider rotate-45 z-10">
                  Featured
                </div>
              )}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={lot.img}
                  alt={lot.area}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-gold">
                  {lot.tag}
                </span>
                <h3 className="font-serif text-3xl text-cream my-2">{lot.area}</h3>
                <p className="text-sm text-gray-500 mb-5 leading-relaxed">
                  {lot.sub}
                </p>
                <a
                  href="#contact"
                  className="text-sm font-semibold text-gold hover:text-gold-light transition-colors tracking-wide"
                >
                  Request Info &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
