"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MuxPlayer from "@/components/ui/MuxPlayer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getBrand } from "@/lib/brand";
import { sectionDroneFrames } from "@/lib/droneFrames";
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
    secondaryAction: "Request Information",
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
    secondaryAction: "Solicitar información",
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
  const words = text.split(" ");

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
            {word.split("").map((character, characterIndex) => (
              <span
                key={`${character}-${characterIndex}`}
                className="char inline-block"
                style={{ transformOrigin: "center bottom" }}
              >
                {character}
              </span>
            ))}
            {wordIndex < words.length - 1 ? "\u00A0" : null}
          </span>
        ))}
      </span>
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
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldAnimateIntro = !hasPlayedIntroRef.current && !reduceMotion;
    const introDelay = 0.1;

    const ctx = gsap.context(() => {
      if (!reduceMotion) {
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
      }

      if (shouldAnimateIntro) {
        const timeline = gsap.timeline({
          delay: introDelay,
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
          timeline.fromTo(
            chars,
            { opacity: 0, y: 80, rotateX: -40 },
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
        duration: reduceMotion ? 0 : 14,
        ease: "none",
        delay: shouldAnimateIntro ? introDelay : 0,
      });

      if (!reduceMotion) {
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
        className="section-shell relative flex min-h-[100svh] flex-col justify-start overflow-hidden pt-32 sm:pt-36 lg:h-screen lg:min-h-[700px] lg:justify-end lg:pt-0"
      >
        <div ref={parallaxRef} className="hero-parallax absolute inset-0">
          <div ref={mediaRef} className="relative h-[120%] scale-[1.08]">
            <Image
              src={sectionDroneFrames.hero}
              alt=""
              fill
              loading="eager"
              sizes="100vw"
              className="object-cover"
            />
            <MuxPlayer
              playbackId="OPebmlm6gw7OYuoI7ui4Dn7pY7fBvCvoRPAJ02MBdQWM"
              poster={sectionDroneFrames.hero}
              title={`${brand.fullName} Hero Video`}
              videoId="dynatech-sur-hero"
              autoplayMuted
              loop
              chromeless
              className="hero-mux relative z-[1] pointer-events-none h-full w-full"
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
            className="mb-5 text-xs font-medium uppercase tracking-[.2em] text-gold"
          >
            {copy.eyebrow}
          </p>

          <h1 className="mb-5">
            <span
              data-hero-split
              className="block max-w-[820px] font-serif text-[clamp(2.2rem,5.6vw,4.9rem)] leading-[.95] text-cream"
            >
              <SplitText text={copy.title} />
            </span>
            <span
              data-hero-split
              className="block max-w-[920px] font-serif text-[clamp(1.35rem,3vw,2.5rem)] italic leading-[1.1] text-gold"
            >
              <SplitText text={copy.heading} />
            </span>
          </h1>

          <p
            data-hero-reveal
            className="mb-4 max-w-[600px] text-[clamp(1rem,1.4vw,1.2rem)] font-medium leading-relaxed text-cream/90"
          >
            {copy.bodyPrimary}
          </p>

          <p
            data-hero-reveal
            className="mb-8 max-w-[580px] text-[clamp(.9rem,1.2vw,1.05rem)] leading-relaxed text-gray-200"
          >
            {copy.bodySecondary}
          </p>

          <div data-hero-reveal className="mb-0 flex flex-wrap gap-3">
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
              <i className="fa-solid fa-file-lines ml-1 text-xs" />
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
            <div key={`${stat.label}-${index}`} data-hero-reveal>
              <strong
                className="block font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-none text-cream"
              >
                {stat.value.toLocaleString()}
              </strong>
              <small className="text-[.7rem] tracking-wide text-gray-300/85">{stat.label}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
