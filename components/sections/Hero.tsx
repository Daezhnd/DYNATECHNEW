"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MuxPlayer from "@/components/ui/MuxPlayer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getBrand } from "@/lib/brand";
import { getHeroStats } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Hermosillo, Sonora, Mexico",
    title: "Dynatech Sur Industrial Park",
    heading:
      "Strategic Industrial, Automotive & Logistics Hub in Hermosillo, Sonora, Mexico",
    bodyPrimary:
      "A world-class industrial park designed for manufacturing, automotive, logistics, distribution and regional connectivity.",
    bodySecondary:
      "Dynatech Sur is a strategic industrial platform with strong infrastructure, multimodal connectivity and access to key domestic and international markets.",
    primaryAction: "View Available Land",
    secondaryAction: "Download Brochure",
    tertiaryAction: "Contact Us",
  },
  es: {
    eyebrow: "Hermosillo, Sonora, México",
    title: "Dynatech Sur Industrial Park",
    heading:
      "Hub estratégico industrial, automotriz y logístico en Hermosillo, Sonora, México",
    bodyPrimary:
      "Un parque industrial de clase mundial diseñado para manufactura, automotriz, logística, distribución y conectividad regional.",
    bodySecondary:
      "Dynatech Sur es una plataforma industrial estratégica con infraestructura sólida, conectividad multimodal y acceso a mercados clave nacionales e internacionales.",
    primaryAction: "Ver disponibilidad",
    secondaryAction: "Descargar brochure",
    tertiaryAction: "Contáctanos",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    heading: string;
    bodyPrimary: string;
    bodySecondary: string;
    primaryAction: string;
    secondaryAction: string;
    tertiaryAction: string;
  }
>;

function SplitText({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((character, index) => (
        <span
          key={index}
          className="char inline-block opacity-0"
          style={{
            transform: "translateY(80px) rotateX(-40deg)",
            transformOrigin: "center bottom",
          }}
        >
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const hasPlayedIntroRef = useRef(false);
  const { language } = useLanguage();
  const brand = getBrand(language);
  const heroStats = getHeroStats(language);
  const copy = copyByLanguage[language];

  useLayoutEffect(() => {
    if (!wrapRef.current) return;

    const revealElements = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]", wrapRef.current);
    const splitElements = gsap.utils.toArray<HTMLElement>("[data-hero-split]", wrapRef.current);
    const statElements = gsap.utils.toArray<HTMLElement>("[data-count]", wrapRef.current);
    const shouldAnimateIntro = !hasPlayedIntroRef.current;

    const ctx = gsap.context(() => {
      gsap.to(wrapRef.current, {
        scale: 0.92,
        borderRadius: "24px",
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (shouldAnimateIntro) {
        const timeline = gsap.timeline({
          delay: 2.2,
          defaults: { ease: "power3.out" },
        });

        timeline.fromTo(
          revealElements,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.1,
          }
        );

        splitElements.forEach((spanElement) => {
          gsap.set(spanElement, { opacity: 1 });

          const chars = spanElement.querySelectorAll(".char");
          timeline.to(
            chars,
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              duration: 0.8,
              stagger: 0.03,
              ease: "power4.out",
            },
            "-=0.8"
          );
        });
      } else {
        gsap.set(revealElements, { opacity: 1, y: 0 });
        gsap.set(splitElements, { opacity: 1 });
        splitElements.forEach((spanElement) => {
          gsap.set(spanElement.querySelectorAll(".char"), {
            opacity: 1,
            y: 0,
            rotateX: 0,
          });
        });
      }

      gsap.to(mediaRef.current, {
        scale: 1,
        duration: 14,
        ease: "none",
        delay: shouldAnimateIntro ? 2.2 : 0,
      });

      gsap.to(parallaxRef.current, {
        y: -140,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(midLayerRef.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(nearLayerRef.current, {
        y: -42,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      if (shouldAnimateIntro) {
        statElements.forEach((element) => {
          ScrollTrigger.create({
            trigger: element,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const target = parseInt(element.dataset.count ?? "0", 10);
              const value = { current: 0 };
              gsap.to(value, {
                current: target,
                duration: 2.2,
                ease: "power2.out",
                onUpdate() {
                  element.textContent = Math.round(value.current).toLocaleString();
                },
              });
            },
          });
        });
      } else {
        statElements.forEach((element) => {
          const target = parseInt(element.dataset.count ?? "0", 10);
          element.textContent = target.toLocaleString();
        });
      }
    }, wrapRef);

    hasPlayedIntroRef.current = true;

    return () => ctx.revert();
  }, [language]);

  return (
    <div
      id="heroWrap"
      ref={wrapRef}
      className="relative overflow-hidden will-change-transform"
      style={{ borderRadius: 0 }}
    >
      <section
        id="hero"
        ref={sectionRef}
        className="section-shell relative flex h-screen min-h-[700px] flex-col justify-end overflow-hidden pt-24 sm:pt-28 lg:pt-0"
      >
        <div ref={parallaxRef} className="hero-parallax absolute inset-0">
          <div ref={mediaRef} className="relative h-[120%] scale-[1.08]">
            <MuxPlayer
              playbackId="OPebmlm6gw7OYuoI7ui4Dn7pY7fBvCvoRPAJ02MBdQWM"
              title={`${brand.fullName} Hero Video`}
              videoId="dynatech-sur-hero"
              autoplayMuted
              loop
              chromeless
              className="pointer-events-none h-full w-full"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/78 via-dark-900/24 to-dark-900/28" />
        </div>

        <div ref={midLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="orb orb-gold left-[4%] -top-[26%] h-[560px] w-[560px] opacity-55" />
          <div className="orb orb-blue bottom-[-30%] right-[10%] h-[460px] w-[460px] opacity-42" />
          <div className="absolute inset-0 bg-[radial-gradient(72%_52%_at_50%_20%,rgba(255,255,255,.16),rgba(255,255,255,0)_74%)] opacity-40" />
        </div>

        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="light-sweep" style={{ animationDelay: "1.2s", animationDuration: "12s" }} />
        </div>

        <div className="relative z-10 max-w-[860px] px-6 lg:px-[7vw]">
          <p
            data-hero-reveal
            className="mb-5 text-xs font-medium uppercase tracking-[.2em] text-gold opacity-0"
          >
            {copy.eyebrow}
          </p>

          <h1 className="mb-5">
            <span
              data-hero-split
              className="block max-w-[820px] font-serif text-[clamp(2.2rem,5.6vw,4.9rem)] leading-[.95] text-cream opacity-0"
            >
              <SplitText text={copy.title} />
            </span>
            <span
              data-hero-split
              className="block max-w-[920px] font-serif text-[clamp(1.35rem,3vw,2.5rem)] italic leading-[1.1] text-gold opacity-0"
            >
              <SplitText text={copy.heading} />
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mb-4 max-w-[600px] text-[clamp(1rem,1.4vw,1.2rem)] font-medium leading-relaxed text-cream/90 opacity-0"
          >
            {copy.bodyPrimary}
          </p>

          <p
            data-hero-reveal
            className="mb-8 max-w-[580px] text-[clamp(.9rem,1.2vw,1.05rem)] leading-relaxed text-gray-200 opacity-0"
          >
            {copy.bodySecondary}
          </p>

          <div data-hero-reveal className="mb-0 flex flex-wrap gap-3 opacity-0">
            <a
              href="#land"
              className="inline-flex w-full items-center justify-center gap-2 bg-gold px-9 py-4 text-sm font-bold tracking-wide text-dark-900 transition-all hover:bg-gold-light sm:w-auto"
            >
              {copy.primaryAction}
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 border border-white/28 bg-white/[0.03] px-9 py-4 text-sm font-medium text-cream transition-all hover:border-gold hover:text-gold sm:w-auto"
            >
              {copy.secondaryAction}
              <i className="fa-solid fa-download ml-1 text-xs" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 border border-gold/25 bg-dark-900/45 px-9 py-4 text-sm font-medium text-cream transition-all hover:border-gold hover:bg-dark-900/65 hover:text-gold sm:w-auto"
            >
              {copy.tertiaryAction}
              <i className="fa-solid fa-arrow-right ml-1 text-xs" />
            </a>
          </div>
        </div>

        <div className="relative z-10 mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/16 bg-gradient-to-t from-dark-900/28 to-transparent px-6 py-7 sm:flex sm:flex-wrap sm:gap-[clamp(24px,5vw,72px)] lg:px-[7vw]">
          {heroStats.map((stat, index) => (
            <div key={`${stat.label}-${index}`} data-hero-reveal className="opacity-0">
              <strong
                className="block font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-none text-cream"
                data-count={stat.value}
              >
                0
              </strong>
              <small className="text-[.7rem] tracking-wide text-gray-300/85">{stat.label}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
