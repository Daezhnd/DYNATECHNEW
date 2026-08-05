"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { logisticsHighlightDroneFrames, sectionDroneFrames } from "@/lib/droneFrames";
import { getLogisticsHighlights, getVisionText } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Logistics & Market Connectivity",
    title: "Logistics Platform with Regional and Cross-Border Reach",
    keyStrengths: "Key Strengths",
    imageLabel: "Operational signal",
    imageText:
      "Road access, rail proximity and logistics-oriented users reinforce the park as a regional distribution and cross-border support platform.",
  },
  es: {
    eyebrow: "Plataforma logística y acceso a mercados",
    title: "Plataforma logística con alcance regional y transfronterizo",
    keyStrengths: "Puntos clave",
    imageLabel: "Señal operativa",
    imageText:
      "La conexión carretera, la cercanía ferroviaria y la presencia de usuarios orientados a logística refuerzan al parque como plataforma de distribución regional y soporte transfronterizo.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    keyStrengths: string;
    imageLabel: string;
    imageText: string;
  }
>;

const highlightVisuals = {
  en: [
    { metric: "Fit for logistics & distribution", detail: "Infrastructure and land profile designed for warehousing, distribution and freight-oriented operations" },
    { metric: "Amazon as trusted reference", detail: "The presence of Amazon reinforces operational confidence and the park's logistics credentials" },
    { metric: "E-commerce, fulfillment & warehousing", detail: "Well positioned for storage, fulfillment flows and regional e-commerce operations" },
    { metric: "Regional market connectivity", detail: "Strong road access links the park with northern Mexico markets and cross-border routes" },
    { metric: "Rail & intermodal integration", detail: "Rail proximity and intermodal infrastructure strengthen multimodal freight strategies" },
  ],
  es: [
    { metric: "Perfil apto para logística y distribución", detail: "Infraestructura y perfil de tierra diseñados para almacenamiento, distribución y operaciones orientadas a carga" },
    { metric: "Amazon como referencia de confianza", detail: "La presencia de Amazon refuerza la confianza operativa y las credenciales logísticas del parque" },
    { metric: "Potencial para e-commerce, fulfillment y almacenamiento", detail: "Bien posicionado para almacenamiento, flujos de fulfillment y operaciones regionales de e-commerce" },
    { metric: "Conectividad regional hacia otros mercados", detail: "La conectividad carretera vincula al parque con mercados del norte de México y rutas transfronterizas" },
    { metric: "Integración con infraestructura ferroviaria e intermodal", detail: "La cercanía ferroviaria y la infraestructura intermodal fortalecen estrategias multimodales de carga" },
  ],
} as const satisfies Record<
  Language,
  { metric: string; detail: string }[]
>;

export default function LogisticsConnectivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const visionText = getVisionText(language);
  const logisticsHighlights = getLogisticsHighlights(language);
  const visuals = highlightVisuals[language];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgLayerRef.current, {
        y: -56,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".logistics-row",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        mediaRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mediaRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="logistics"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom relative overflow-hidden bg-dark-900 vignette"
      style={{ "--fade-from": "#080b10", "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      <div ref={bgLayerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="relative h-[112%] w-full">
          <Image
            src={sectionDroneFrames.logisticsAmbient}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.05]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/96 via-dark-900/84 to-dark-900/96" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1340px] gap-14 px-6 py-[clamp(100px,14vw,180px)] lg:px-[7vw] xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] xl:gap-20">
        <div className="xl:self-start">
          <p className="eyebrow mb-5">{copy.eyebrow}</p>
          <h2 className="max-w-[560px] font-serif text-[clamp(2.2rem,4.2vw,4rem)] leading-[1.06] text-cream">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-[540px] text-base leading-relaxed text-gray-300">
            {visionText}
          </p>

          <figure ref={mediaRef} className="mt-10 overflow-hidden border border-white/[.08] bg-dark-900">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={logisticsHighlightDroneFrames[1]}
                alt=""
                fill
                sizes="(min-width: 1280px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />
            </div>
            <figcaption className="border-t border-white/[.08] px-6 py-5">
              <p className="text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                {copy.imageLabel}
              </p>
              <p className="mt-3 max-w-[440px] text-sm leading-relaxed text-gray-300">
                {copy.imageText}
              </p>
            </figcaption>
          </figure>
        </div>

        <div>
          <p className="mb-6 text-[0.68rem] uppercase tracking-[0.24em] text-gray-500">
            {copy.keyStrengths}
          </p>
          <div>
            {logisticsHighlights.map((item, index) => (
              <article
                key={item.title}
                className="logistics-row border-t border-white/[.08] py-8 lg:py-10"
              >
                <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(180px,0.5fr)] md:gap-8">
                  <div>
                    <p className="mb-3 text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                      {visuals[index].metric}
                    </p>
                    <h3 className="break-words font-serif text-[clamp(1.55rem,2.1vw,2.05rem)] leading-[1.08] text-cream">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[560px] text-sm leading-relaxed text-gray-300 md:text-base">
                      {item.sub}
                    </p>
                  </div>
                  <div aria-hidden="true" className="md:border-l md:border-white/[.08] md:pl-6">
                    <p className="break-words text-[0.7rem] uppercase tracking-[0.22em] text-gray-400">
                      {visuals[index].detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
