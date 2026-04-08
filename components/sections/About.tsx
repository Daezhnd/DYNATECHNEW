"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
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
  const pinRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const desktopPanelsRef = useRef<(HTMLElement | null)[]>([]);
  const mobilePanelsRef = useRef<(HTMLElement | null)[]>([]);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const aboutItems = getAboutItems(language);
  const totalPanels = aboutItems.length;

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

      const media = gsap.matchMedia();

      media.add("(min-width: 769px)", () => {
        if (!pinRef.current) return;

        const panels = desktopPanelsRef.current.filter(
          (panel): panel is HTMLElement => panel !== null
        );
        if (!panels.length) return;

        gsap.set(panels, { autoAlpha: 0, yPercent: 8, scale: 0.985 });
        gsap.set(panels[0], { autoAlpha: 1, yPercent: 0, scale: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${Math.max(totalPanels - 1, 1) * window.innerHeight * 0.78}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${self.progress * 100}%`;
              }
            },
          },
        });

        panels.forEach((panel, index) => {
          if (index === panels.length - 1) return;

          const nextPanel = panels[index + 1];
          const currentContent = panel.querySelector("[data-panel-content]");
          const nextContent = nextPanel.querySelector("[data-panel-content]");

          timeline
            .to(
              panel,
              {
                autoAlpha: 0,
                yPercent: -8,
                scale: 0.97,
                duration: 0.9,
                ease: "power2.inOut",
              },
              index
            )
            .fromTo(
              nextPanel,
              { autoAlpha: 0, yPercent: 10, scale: 1.03 },
              {
                autoAlpha: 1,
                yPercent: 0,
                scale: 1,
                duration: 0.9,
                ease: "power2.out",
              },
              index + 0.08
            );

          if (currentContent) {
            timeline.to(
              currentContent,
              {
                y: -24,
                opacity: 0,
                duration: 0.6,
                ease: "power2.inOut",
              },
              index
            );
          }

          if (nextContent) {
            timeline.fromTo(
              nextContent,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
              },
              index + 0.18
            );
          }
        });
      });

      media.add("(max-width: 768px)", () => {
        mobilePanelsRef.current.forEach((panel) => {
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
                start: "top 85%",
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language, totalPanels]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-shell section-fade-bottom relative bg-dark-900"
      style={{ "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div
        ref={introRef}
        className="relative z-10 mx-auto max-w-[820px] px-6 pt-[clamp(100px,14vw,200px)] pb-[clamp(60px,8vw,120px)] text-center opacity-0 lg:px-[7vw]"
      >
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] text-cream">
          {copy.title}
        </h2>
        <p className="mx-auto mt-6 max-w-[760px] text-sm leading-relaxed text-gray-300 lg:text-base">
          {copy.body}
        </p>
      </div>

      <div
        ref={pinRef}
        className="relative hidden overflow-hidden min-[769px]:block"
        style={{ height: "100vh" }}
      >
        <div className="absolute inset-x-0 top-8 z-20 px-6 lg:px-[7vw]">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex items-center justify-between gap-8 border-t border-white/[.08] pt-4">
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-gold/70">
                {copy.evolutionLabel}
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-gray-500">
                {copy.chaptersLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-full">
          {aboutItems.map((item, index) => (
            <div
              key={item.num}
              ref={(element) => {
                desktopPanelsRef.current[index] = element;
              }}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: totalPanels - index }}
            >
              <div className="absolute inset-0">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={index === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-900/96 via-dark-900/78 to-dark-900/38" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.18),transparent_36%)]" />
              </div>

              <span
                className="pointer-events-none absolute right-[8%] top-1/2 -translate-y-1/2 select-none font-serif leading-none text-transparent"
                style={{
                  fontSize: "clamp(10rem, 18vw, 20rem)",
                  WebkitTextStroke: "2px rgba(201,168,76,0.14)",
                }}
                aria-hidden="true"
              >
                {item.num}
              </span>

              <div
                data-panel-content
                className="relative z-10 flex h-full items-center px-6 lg:px-[7vw]"
              >
                <div className="mx-auto grid w-full max-w-[1200px] grid-cols-[120px_minmax(0,640px)] items-center gap-10">
                  <div className="pt-3">
                    <span className="block font-serif text-[clamp(3.4rem,5vw,5.4rem)] leading-none text-gold/85">
                      {item.num}
                    </span>
                    <div className="mt-6 h-24 w-px bg-gradient-to-b from-gold/65 via-gold/20 to-transparent" />
                  </div>

                  <div className="max-w-[640px]">
                    <p className="mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-gold/65">
                      {copy.eyebrow}
                    </p>
                    <h3 className="mb-6 font-serif text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.08] text-cream">
                      {item.title}
                    </h3>
                    <p className="max-w-[560px] text-base leading-relaxed text-gray-300 lg:text-lg">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-white/[.06]">
          <div
            ref={progressBarRef}
            className="h-full bg-gold/70 transition-none"
            style={{ width: "0%" }}
          />
        </div>
      </div>

      <div className="space-y-6 px-6 pb-[clamp(60px,10vw,120px)] min-[769px]:hidden">
        {aboutItems.map((item, index) => (
          <article
            key={item.num}
            ref={(element) => {
              mobilePanelsRef.current[index] = element;
            }}
            className="relative overflow-hidden border border-white/[.07] bg-dark-800/60 backdrop-blur-sm"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={item.img} alt={item.alt} fill className="object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              <span
                className="absolute bottom-3 right-4 font-serif text-[clamp(3rem,12vw,5rem)] leading-none text-gold/15"
                aria-hidden="true"
              >
                {item.num}
              </span>
            </div>
            <div className="p-6">
              <div className="mb-4 h-[2px] w-8 bg-gold" />
              <h3 className="mb-3 font-serif text-[clamp(1.35rem,5.2vw,1.9rem)] text-cream">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
