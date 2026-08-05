"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { referenceMaterial } from "@/lib/referenceMaterial";
import { getInfrastructureItems } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Infrastructure",
    titleLead: "Infrastructure ready to support",
    titleAccent: "manufacturing, warehousing, logistics",
    titleTrail: "and industrial operations",
    body:
      "Dynatech Sur provides installed infrastructure and confirmed utility allocations to support manufacturing, warehousing, logistics and industrial operations.",
    imageAlt: "Infrastructure",
    galleryLabels: [
      "115 kV high-voltage service",
      "Potable-water and sanitary networks",
      "Fiber-optic infrastructure",
      "Freight-ready internal roads",
    ],
  },
  es: {
    eyebrow: "Infraestructura",
    titleLead: "Infraestructura lista para respaldar",
    titleAccent: "manufactura, almacenamiento, logística",
    titleTrail: "y operación industrial",
    body:
      "Dynatech Sur cuenta con infraestructura instalada y dotaciones confirmadas para respaldar manufactura, almacenamiento, logística y operaciones industriales.",
    imageAlt: "Infraestructura",
    galleryLabels: [
      "Servicio de alta tensión de 115 kV",
      "Redes de agua potable y drenaje",
      "Infraestructura de fibra óptica",
      "Vialidades interiores para carga",
    ],
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTrail: string;
    body: string;
    imageAlt: string;
    galleryLabels: readonly string[];
  }
>;

const galleryImages = [
  referenceMaterial.infrastructure.electricalHighVoltage,
  referenceMaterial.infrastructure.waterSewer,
  referenceMaterial.infrastructure.fiberOptic,
  referenceMaterial.infrastructure.heavyDutyRoads,
] as const;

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
      gsap.to(bgRef.current, {
        y: -82,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(orbLayerRef.current, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(nearLayerRef.current, {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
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
      className="section-shell section-fade-top section-fade-bottom vignette relative isolate overflow-hidden bg-dark-900"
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
        className="infra-pin relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-dark-900 px-6 py-[clamp(110px,12vw,170px)] lg:px-[7vw]"
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            ref={bgRef}
            src={referenceMaterial.infrastructure.heavyDutyRoads}
            alt={copy.imageAlt}
            fill
            sizes="100vw"
            className="object-cover opacity-30 will-change-transform"
          />
          <div className="absolute inset-0 bg-dark-900/80" />
        </div>

        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="light-sweep" style={{ animationDelay: "2.2s", animationDuration: "10.5s" }} />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <p className="eyebrow mb-4">{copy.eyebrow}</p>
          <h2 className="mb-6 max-w-[640px] font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
            {copy.titleTrail}
          </h2>
          <p className="mb-16 max-w-[560px] text-base leading-relaxed text-gray-400">
            {copy.body}
          </p>

          <div id="infra-gallery" className="mb-14 grid scroll-mt-24 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <figure
                key={image}
                className="infra-item group relative aspect-[4/3] overflow-hidden border border-white/[.08] bg-dark-800"
              >
                <Image
                  src={image}
                  alt={`${copy.imageAlt}: ${copy.galleryLabels[index]}`}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/95 via-dark-900/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-cream">
                  {copy.galleryLabels[index]}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {infrastructureItems.map((item) => (
              <div
                key={item.title}
                className="infra-item border-b border-white/[.06] p-6 sm:p-8"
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
