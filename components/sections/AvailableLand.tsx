"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import HorizontalRail from "@/components/ui/HorizontalRail";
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
    mapLabel: "Site plan",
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
    mapLabel: "Plano del lote",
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
    mapLabel: string;
  }
>;

export default function AvailableLand() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { language } = useLanguage();
  const availableLots = getAvailableLots(language);
  const copy = copyByLanguage[language];

  const setCardRef = useCallback((element: HTMLDivElement | null, index: number) => {
    cardsRef.current[index] = element;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lot-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.innerWidth <= 1024 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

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
      className="section-shell section-fade-top section-fade-bottom relative overflow-clip bg-dark-800"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div className="orb orb-gold left-[-8%] top-[30%] h-[500px] w-[500px] opacity-30" />
      <div className="orb orb-blue right-[-5%] top-[20%] h-[400px] w-[400px] opacity-25" />

      <HorizontalRail
        label={`${copy.titleLead} ${copy.titleAccent}`}
        hint={copy.scrollHint}
        trackClassName="land-horizontal-track"
      >
        <div className="horizontal-rail-panel horizontal-rail-intro relative z-10 self-center md:col-span-2 xl:col-span-1">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="mb-6 font-serif text-[clamp(2.5rem,5vw,4.8rem)] leading-[1.03] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
          </h2>
          <p className="text-base leading-relaxed text-gray-300">{copy.body}</p>
        </div>

        {availableLots.map((lot, index) => (
          <div
            key={`${lot.area}-mobile-${index}`}
            ref={(element) => setCardRef(element, index)}
            className="lot-card horizontal-rail-panel group relative z-10 self-center"
          >
            {lot.featured && (
              <div className="absolute left-4 top-4 z-10 bg-gold px-3 py-2 text-[.62rem] font-bold uppercase tracking-[.16em] text-dark-900">
                {copy.featuredRibbon}
              </div>
            )}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={lot.img}
                alt={`${copy.mapLabel}: ${lot.area}`}
                fill
                sizes="(min-width: 1280px) 34vw, (min-width: 640px) 50vw, 100vw"
                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 left-3 bg-dark-900/85 px-3 py-2 text-[.58rem] font-semibold uppercase tracking-[.16em] text-cream backdrop-blur-sm">
                {copy.mapLabel}
              </span>
            </div>
            <div className="mt-6 border-t border-white/[.12] pt-5">
              <span className="text-[.68rem] font-semibold uppercase tracking-[.14em] text-gold">
                {lot.tag}
              </span>
              <h3 className="my-2 font-serif text-3xl text-cream">{lot.area}</h3>
              <p className="mb-5 text-sm leading-relaxed text-gray-500">{lot.sub}</p>
              <a
                href="#contact"
                aria-label={`${copy.requestInfo}: ${lot.area}`}
                className="inline-flex min-h-11 items-center text-sm font-semibold tracking-wide text-gold transition-colors hover:text-gold-light"
              >
                {copy.requestInfo} &rarr;
              </a>
            </div>
          </div>
        ))}
      </HorizontalRail>
    </section>
  );
}
