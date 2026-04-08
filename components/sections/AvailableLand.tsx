"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getAvailableLots } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Available Land",
    titleLead: "Available Industrial &",
    titleAccent: "Logistics Land",
    body:
      "Available sites are suitable for manufacturing plants, logistics centers, warehousing, distribution hubs and build-to-suit industrial projects.",
    scrollHint: "Scroll to explore",
    featuredRibbon: "Featured",
    requestInfo: "Request Info",
  },
  es: {
    eyebrow: "Tierra Disponible",
    titleLead: "Tierra Disponible para Usos",
    titleAccent: "Industriales y Logísticos",
    body:
      "Los terrenos disponibles son aptos para plantas de manufactura, centros logísticos, almacenamiento, hubs de distribución y proyectos industriales build-to-suit.",
    scrollHint: "Desplaza para explorar",
    featuredRibbon: "Destacado",
    requestInfo: "Solicitar información",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    scrollHint: string;
    featuredRibbon: string;
    requestInfo: string;
  }
>;

export default function AvailableLand() {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { language } = useLanguage();
  const availableLots = getAvailableLots(language);
  const copy = copyByLanguage[language];

  const setCardRef = useCallback((element: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = element;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 1025px)", () => {
        const landSection = sectionRef.current;
        const landHorizontal = horizontalRef.current;
        if (!landSection || !landHorizontal) return;

        gsap.to(landHorizontal, {
          x: () => -(landHorizontal.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: landSection,
            start: "top top",
            end: () => `+=${landHorizontal.scrollWidth - window.innerWidth}`,
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      media.add("(max-width: 1024px)", () => {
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
  }, [language]);

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth <= 1024) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    const handlers: { card: HTMLDivElement; move: (event: MouseEvent) => void; leave: () => void }[] = [];

    cards.forEach((card) => {
      const move = (event: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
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
  }, [language]);

  return (
    <section
      id="land"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom relative overflow-hidden bg-dark-800"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div className="orb orb-gold left-[-8%] top-[30%] h-[500px] w-[500px] opacity-30" />
      <div className="orb orb-blue right-[-5%] top-[20%] h-[400px] w-[400px] opacity-25" />

      <div ref={horizontalRef} className="land-horizontal hidden flex-row flex-nowrap lg:flex">
        <div className="flex h-screen w-screen flex-shrink-0 items-center px-6 lg:px-[7vw]">
          <div className="max-w-[560px]">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="mb-6 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-cream">
              {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
            </h2>
            <p className="mb-10 text-base leading-relaxed text-gray-300">{copy.body}</p>
            <div className="flex items-center gap-3 text-sm tracking-wide text-gray-400">
              <span>{copy.scrollHint}</span>
              <svg
                className="h-5 w-5 animate-pulse"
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

        {availableLots.map((lot, index) => (
          <div
            key={`${lot.area}-${index}`}
            className="flex h-screen w-[85vw] flex-shrink-0 items-center px-4 lg:w-[40vw]"
          >
            <div
              ref={(element) => setCardRef(element, index)}
              className="lot-card group relative w-full overflow-hidden bg-dark-900"
              style={{ willChange: "transform" }}
            >
              {lot.featured && (
                <div className="absolute top-4 right-[-32px] z-10 rotate-45 bg-gold px-10 py-1 text-[.65rem] font-bold uppercase tracking-wider text-dark-900">
                  {copy.featuredRibbon}
                </div>
              )}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={lot.img}
                  alt={lot.area}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-gold">
                  {lot.tag}
                </span>
                <h3 className="my-2 font-serif text-3xl text-cream">{lot.area}</h3>
                <p className="mb-5 text-sm leading-relaxed text-gray-500">{lot.sub}</p>
                <a
                  href="#contact"
                  className="text-sm font-semibold tracking-wide text-gold transition-colors hover:text-gold-light"
                >
                  {copy.requestInfo} &rarr;
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-[clamp(100px,14vw,180px)] lg:hidden">
        <div className="mb-16 max-w-[560px]">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="mb-6 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
          </h2>
          <p className="text-base leading-relaxed text-gray-300">{copy.body}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {availableLots.map((lot, index) => (
            <div
              key={`${lot.area}-mobile-${index}`}
              className="lot-card group relative overflow-hidden bg-dark-900 opacity-0"
            >
              {lot.featured && (
                <div className="absolute top-4 right-[-32px] z-10 rotate-45 bg-gold px-10 py-1 text-[.65rem] font-bold uppercase tracking-wider text-dark-900">
                  {copy.featuredRibbon}
                </div>
              )}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={lot.img}
                  alt={lot.area}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-gold">
                  {lot.tag}
                </span>
                <h3 className="my-2 font-serif text-3xl text-cream">{lot.area}</h3>
                <p className="mb-5 text-sm leading-relaxed text-gray-500">{lot.sub}</p>
                <a
                  href="#contact"
                  className="text-sm font-semibold tracking-wide text-gold transition-colors hover:text-gold-light"
                >
                  {copy.requestInfo} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
