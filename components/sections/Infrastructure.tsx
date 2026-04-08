"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { sectionDroneFrames } from "@/lib/droneFrames";
import { getInfrastructureItems } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Infrastructure",
    title:
      "Infrastructure ready to support manufacturing, warehousing, logistics and industrial operations",
    emphasis: "manufacturing, warehousing, logistics",
    body:
      "Dynatech South provides infrastructure that serves not only traditional manufacturing but also warehousing, distribution and logistics-driven operations.",
    imageAlt: "Infrastructure",
  },
  es: {
    eyebrow: "Infraestructura",
    title:
      "Infraestructura lista para respaldar manufactura, almacenamiento, logística y operación industrial",
    emphasis: "manufactura, almacenamiento, logística",
    body:
      "Dynatech Sur cuenta con infraestructura para atender no solo manufactura tradicional, sino también almacenamiento, distribución y operaciones impulsadas por logística.",
    imageAlt: "Infraestructura",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    emphasis: string;
    body: string;
    imageAlt: string;
  }
>;

export default function Infrastructure() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const infrastructureItems = getInfrastructureItems(language);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      });

      gsap.to(bgRef.current, {
        y: -82,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(orbLayerRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(nearLayerRef.current, {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.set(".infra-item", { y: 30, opacity: 0 });

      ScrollTrigger.create({
        trigger: ".infra-item",
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(".infra-item", {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="infra"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom vignette relative"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-warm right-[5%] top-[5%] h-[450px] w-[450px] opacity-40" />
        <div className="orb orb-gold bottom-[10%] left-[10%] h-[350px] w-[350px] opacity-30" />
      </div>

      <span
        className="pointer-events-none absolute right-[-4%] top-[8%] z-[1] select-none font-serif text-[clamp(5rem,13vw,13rem)] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.03)" }}
        aria-hidden
      >
        POWER
      </span>

      <div
        ref={pinRef}
        className="infra-pin relative flex min-h-screen flex-col justify-center overflow-hidden px-6 lg:px-[7vw]"
      >
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={bgRef}
            src={sectionDroneFrames.infrastructure}
            alt={copy.imageAlt}
            className="h-full w-full object-cover opacity-30 will-change-transform"
          />
          <div className="absolute inset-0 bg-dark-900/80" />
        </div>

        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="light-sweep" style={{ animationDelay: "2.2s", animationDuration: "10.5s" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <p className="eyebrow mb-4">{copy.eyebrow}</p>
          <h2 className="mb-6 max-w-[640px] font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] text-cream">
            {language === "en" ? (
              <>
                Infrastructure ready to support{" "}
                <em className="italic text-gold">{copy.emphasis}</em> and industrial operations
              </>
            ) : (
              <>
                Infraestructura lista para respaldar{" "}
                <em className="italic text-gold">{copy.emphasis}</em> y operación industrial
              </>
            )}
          </h2>
          <p className="mb-16 max-w-[560px] text-base leading-relaxed text-gray-400">
            {copy.body}
          </p>

          <div className="grid grid-cols-2 gap-0 lg:grid-cols-4">
            {infrastructureItems.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className={`infra-item p-8 border-b border-white/[.06] ${
                  index % 4 !== 0 ? "border-l border-white/[.06]" : ""
                } ${index >= 4 ? "border-b-0" : ""}`}
              >
                <strong className="mb-1 block font-serif text-xl text-cream">{item.title}</strong>
                <span className="text-sm text-gray-400">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
