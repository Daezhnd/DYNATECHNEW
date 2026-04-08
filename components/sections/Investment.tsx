"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { sectionDroneFrames } from "@/lib/droneFrames";
import { getInvestmentCards } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Investment Opportunity",
    titleLead: "A strategic",
    titleAccent: "industrial platform",
    titleTrail: "for expansion in Northern Mexico",
    body:
      "Dynatech Sur represents a strategic opportunity for companies seeking industrial expansion in Northern Mexico through a location that combines infrastructure, connectivity, industrial ecosystem and logistics potential.",
    outlineWord: "PLATFORM",
  },
  es: {
    eyebrow: "Oportunidad de Inversión",
    titleLead: "Una",
    titleAccent: "plataforma integral",
    titleTrail: "para expansión en el norte de México",
    body:
      "Dynatech Sur representa una oportunidad estratégica para empresas que buscan expansión industrial en el norte de México, a través de una ubicación que combina infraestructura, conectividad, ecosistema industrial y potencial logístico.",
    outlineWord: "PLATAFORMA",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTrail: string;
    body: string;
    outlineWord: string;
  }
>;

export default function Investment() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const investmentCards = getInvestmentCards(language);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Background parallax ── */
      gsap.to(".invest-parallax-img", {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: "#invest",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── GROWTH outline text parallax ── */
      gsap.to(".invest-growth-text", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: "#invest",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".invest-orb-layer", {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: "#invest",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".invest-near-layer", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: "#invest",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── Stacking cards effect ── */
      const stackCards = gsap.utils.toArray<HTMLElement>(".stack-card");

      // Entrance animation
      stackCards.forEach((card, i) => {
        gsap.from(card, {
          y: 80,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            once: true,
          },
        });
      });

      // Stacking / scale-down on scroll
      stackCards.forEach((card, i) => {
        if (i === stackCards.length - 1) return;
        ScrollTrigger.create({
          trigger: card,
          start: "top 20%",
          end: `+=${window.innerHeight * 0.5}`,
          scrub: true,
          onUpdate: (self) => {
            const progress = self.progress;
            gsap.set(card, {
              scale: 1 - progress * 0.06,
              y: -(progress * 20),
              opacity: 1 - progress * 0.4,
              filter: `brightness(${1 - progress * 0.3})`,
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="invest"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden vignette section-shell section-fade-top"
      style={{ "--fade-from": "#0e1219" } as React.CSSProperties}
    >
      {/* Ambient orbs */}
      <div className="invest-orb-layer absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[500px] h-[500px] top-[10%] left-[60%] opacity-20" />
      </div>

      {/* ── Background image + gradient overlay ── */}
      <div className="absolute inset-0">
        <img
          src={sectionDroneFrames.investment}
          alt="Industrial"
          className="invest-parallax-img w-full h-[120%] object-cover opacity-40 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900/[.93] via-dark-900/75 to-dark-900/88" />
      </div>

      {/* ── GROWTH outline text ── */}
      <span
        className="invest-growth-text absolute bottom-[10%] right-[-3%] text-[clamp(5rem,14vw,15rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] will-change-transform"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.03)" }}
        aria-hidden
      >
        {copy.outlineWord}
      </span>
      <div className="invest-near-layer absolute inset-0 pointer-events-none">
        <div className="light-sweep" style={{ animationDuration: "11.8s", animationDelay: "1.4s" }} />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 px-6 lg:px-[7vw] py-[clamp(100px,12vw,180px)] max-w-[900px]">
        <p className="eyebrow text-gold-light">{copy.eyebrow}</p>
        <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-white leading-[1.12] mb-5">
          {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
          {copy.titleTrail}
        </h2>
        <p className="text-base text-gray-300 leading-relaxed mb-14 max-w-[580px]">
          {copy.body}
        </p>

        {/* ── Stacking cards ── */}
        <div className="flex flex-col gap-4">
          {investmentCards.map((card) => (
            <div
              key={card.num}
              className="stack-card sticky top-[20%] bg-dark-800/80 backdrop-blur-sm border border-white/[.06] rounded-md p-8 flex gap-6 items-start will-change-transform"
              style={{ transformOrigin: "center top" }}
            >
              <span className="font-serif text-4xl text-gold/20 shrink-0 leading-none">
                {card.num}
              </span>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
