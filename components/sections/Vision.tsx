"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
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
      "Dynatech Sur combines automotive supplier readiness, industrial-grade infrastructure, logistics presence, strategic connectivity and expansion capacity for long-term growth.",
    cardLabel: "Competitive Advantage",
  },
  es: {
    eyebrow: "Por qué Dynatech Sur",
    titleLead: "Ventajas",
    titleAccent: "competitivas",
    titleTrail: "que definen al parque",
    body:
      "Dynatech Sur combina preparación para proveedores automotrices, infraestructura de grado industrial, presencia logística, conectividad estratégica y capacidad de expansión para crecer en el largo plazo.",
    cardLabel: "Ventaja Competitiva",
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
  }
>;

const cardImages: Record<string, string> = { ...visionCardDroneFrames };

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const whyDynatechCards = getWhyDynatechCards(language);

  useEffect(() => {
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

      sectionRef.current?.querySelectorAll<HTMLElement>(".vision-feature").forEach(
        (feature, index) => {
          gsap.fromTo(
            feature,
            { x: index % 2 === 0 ? 56 : 36, y: 24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: feature,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom relative overflow-clip bg-dark-900 vignette"
      style={{ "--fade-from": "#080b10", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="relative h-[115%] w-full">
            <Image
              src={sectionDroneFrames.vision}
              alt=""
              fill
              sizes="100vw"
              className="vision-bg object-cover opacity-[0.08]"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/96 via-dark-900/82 to-dark-900/96" />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-16 px-6 py-[clamp(100px,12vw,170px)] lg:grid-cols-[minmax(300px,.8fr)_minmax(0,1.25fr)] lg:items-start lg:px-[7vw] xl:gap-24">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-5">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.02] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
            {copy.titleTrail}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-gray-300">{copy.body}</p>
        </div>

        <div className="border-t border-white/[.1]">
          {whyDynatechCards.map((card) => (
            <article
              key={card.num}
              className="vision-feature grid gap-6 border-b border-white/[.1] py-9 sm:grid-cols-[minmax(150px,220px)_1fr] sm:items-center lg:py-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={cardImages[card.num]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 35vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-4 font-serif text-5xl text-cream/80">
                  {card.num}
                </span>
              </div>
              <div>
                <p className="mb-3 text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                  {copy.cardLabel}
                </p>
                <h3 className="font-serif text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.08] text-cream">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
