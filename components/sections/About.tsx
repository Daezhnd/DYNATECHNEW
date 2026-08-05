"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import HorizontalRail from "@/components/ui/HorizontalRail";
import { getAboutItems } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "About The Park",
    title: "Who We Are",
    body:
      "Dynatech Sur was born as part of Hermosillo's industrial growth, initially driven by the automotive sector and the development of suppliers for Ford. Today, its vocation goes far beyond that origin, consolidating itself as an ideal platform for logistics, distribution, manufacturing and diverse industrial operations.",
    evolutionLabel: "Subtopics",
    chaptersLabel: "Five topics",
  },
  es: {
    eyebrow: "Sobre el Parque",
    title: "Quiénes somos",
    body:
      "Dynatech Sur nació como parte del crecimiento industrial de Hermosillo, impulsado inicialmente por el sector automotriz y el desarrollo de proveedores para Ford. Sin embargo, hoy su vocación va más allá, consolidándose también como una plataforma ideal para logística, distribución, manufactura y operaciones industriales diversas.",
    evolutionLabel: "Subtemas",
    chaptersLabel: "Cinco temas",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    body: string;
    evolutionLabel: string;
    chaptersLabel: string;
  }
>;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLElement | null)[]>([]);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const aboutItems = getAboutItems(language);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: introRef.current,
              start: "top 85%",
            },
          }
        );
      }

      panelsRef.current.forEach((panel) => {
        if (!panel) return;
        gsap.fromTo(
          panel,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-shell section-fade-bottom relative bg-dark-900"
      style={{ "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <HorizontalRail
        label={copy.title}
        hint={`${copy.chaptersLabel} · ${copy.evolutionLabel}`}
        trackClassName="about-horizontal-track"
      >
        <div
          ref={introRef}
          className="horizontal-rail-panel horizontal-rail-intro self-center text-left md:col-span-2 xl:col-span-1"
        >
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.02] text-cream">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-[560px] text-sm leading-relaxed text-gray-300 lg:text-base">
            {copy.body}
          </p>
        </div>

        {aboutItems.map((item, index) => (
          <article
            key={item.num}
            ref={(element) => {
              panelsRef.current[index] = element;
            }}
            className="horizontal-rail-panel relative self-center"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.img}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/55 via-transparent to-transparent" />
              <span
                className="absolute bottom-3 right-4 font-serif text-[clamp(3rem,12vw,5rem)] leading-none text-gold/15"
                aria-hidden="true"
              >
                {item.num}
              </span>
            </div>
            <div className="mt-6 border-l border-gold/45 pl-5">
              <p className="mb-3 text-[.62rem] font-semibold uppercase tracking-[.22em] text-gold/70">
                {copy.evolutionLabel} {item.num}
              </p>
              <h3 className="mb-3 font-serif text-[clamp(1.35rem,5.2vw,1.9rem)] text-cream">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
            </div>
          </article>
        ))}
      </HorizontalRail>
    </section>
  );
}
