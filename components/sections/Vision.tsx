"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { sectionDroneFrames, visionCardDroneFrames } from "@/lib/droneFrames";
import { getWhyDynatechCards } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Why Dynatech Sur",
    titleLead: "Competitive",
    titleAccent: "advantages",
    titleTrail: "that define the park",
    body:
      "Dynatech Sur combines automotive supplier readiness, logistics presence, strategic connectivity and expansion capacity for long-term industrial growth.",
    cardLabel: "Competitive Advantage",
    scrollHint: "Horizontal scroll",
  },
  es: {
    eyebrow: "Why Dynatech Sur",
    titleLead: "Ventajas",
    titleAccent: "competitivas",
    titleTrail: "que definen al parque",
    body:
      "Dynatech Sur combina preparación para proveedores automotrices, presencia logística, conectividad estratégica y capacidad de expansión para crecer industrialmente en el largo plazo.",
    cardLabel: "Ventaja Competitiva",
    scrollHint: "Scroll horizontal",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTrail: string;
    body: string;
    cardLabel: string;
    scrollHint: string;
  }
>;

const cardImages: Record<string, string> = { ...visionCardDroneFrames };

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const whyDynatechCards = getWhyDynatechCards(language);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      gsap.to(".vision-bg", {
        y: -64,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const overflow = Math.max(track.scrollWidth - window.innerWidth, 0);
        if (!overflow) return;

        gsap.to(track, {
          x: -overflow,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${overflow}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.fromTo(
          ".vision-mobile-card",
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [language]);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom relative overflow-hidden bg-dark-900 vignette"
      style={{ "--fade-from": "#080b10", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={sectionDroneFrames.vision}
          alt=""
          className="vision-bg h-[115%] w-full object-cover opacity-[0.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/96 via-dark-900/82 to-dark-900/96" />
      </div>

      <div ref={trackRef} className="relative z-10 hidden lg:flex lg:flex-nowrap">
        <div className="flex h-screen w-[54vw] min-w-[600px] shrink-0 items-end px-[7vw] py-[clamp(100px,12vw,160px)]">
          <div className="max-w-[520px]">
            <p className="eyebrow mb-5">{copy.eyebrow}</p>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.6rem)] leading-[1.04] text-cream">
              {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
              {copy.titleTrail}
            </h2>
            <p className="mt-6 max-w-[460px] text-base leading-relaxed text-gray-300">
              {copy.body}
            </p>
            <div className="mt-10 flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.26em] text-gray-500">
              <span className="h-px w-16 bg-gold/45" />
              {copy.scrollHint}
            </div>
          </div>
        </div>

        {whyDynatechCards.map((card) => (
          <article
            key={card.num}
            className="flex h-screen w-[34vw] min-w-[440px] shrink-0 items-end px-4 py-[6vh]"
          >
            <div className="relative h-[74vh] w-full overflow-hidden border border-white/[.08] bg-dark-900">
              <img
                src={cardImages[card.num]}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/68 to-dark-900/28" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="mb-4 text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                  {copy.cardLabel}
                </p>
                <h3 className="max-w-[360px] font-serif text-[clamp(1.7rem,2.4vw,2.35rem)] leading-[1.08] text-cream">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-[360px] text-sm leading-relaxed text-gray-300">
                  {card.text}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="relative z-10 px-6 py-[clamp(100px,14vw,180px)] lg:hidden">
        <div className="max-w-[560px]">
          <p className="eyebrow mb-5">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(2.1rem,9vw,3.4rem)] leading-[1.06] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
            {copy.titleTrail}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-gray-300">{copy.body}</p>
        </div>

        <div className="mt-12 space-y-6">
          {whyDynatechCards.map((card) => (
            <article key={card.num} className="vision-mobile-card border-t border-white/[.08] pt-5">
              <div className="relative mb-5 aspect-[16/10] overflow-hidden">
                <img src={cardImages[card.num]} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/48 to-transparent" />
              </div>
              <p className="mb-3 text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                {copy.cardLabel}
              </p>
              <h3 className="font-serif text-[1.7rem] leading-[1.08] text-cream">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
