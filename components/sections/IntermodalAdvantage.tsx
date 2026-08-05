"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import {
  intermodalFeatureDroneFrames,
  sectionDroneFrames,
} from "@/lib/droneFrames";
import { referenceMaterial } from "@/lib/referenceMaterial";
import { getIntermodalFeatures } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const featureImages = intermodalFeatureDroneFrames;

const copyByLanguage = {
  en: {
    eyebrow: "Intermodal Advantage",
    imageAlt: "Intermodal logistics",
    titleLead: "Intermodal Railroad",
    titleAccent: "Connectivity",
    body:
      "Dynatech Sur benefits from proximity to an intermodal railroad station located approximately 1 kilometer from the park, adding strategic value for companies that require multimodal freight movement and logistics efficiency.",
    distanceLabel: "Distance to station",
    distanceBody: "One of the closest industrial park-to-rail relationships in the Hermosillo corridor.",
    areaLabel: "Intermodal area",
    areaBody: "A 30-hectare intermodal platform strengthens freight transfer and future logistics operations.",
    summary:
      "This proximity supports import, export, regional distribution and broader supply chain efficiency for logistics-driven users.",
    mapEyebrow: "Intermodal footprint",
    mapTitle: "Rail-adjacent expansion area",
    mapBody:
      "The master plan identifies the Intermodal FFCC platform and the surrounding Phase 3 industrial parcels.",
  },
  es: {
    eyebrow: "Ventaja intermodal",
    imageAlt: "Logística intermodal",
    titleLead: "Conectividad ferroviaria",
    titleAccent: "intermodal",
    body:
      "Dynatech Sur se beneficia de la cercanía a una estación ferroviaria intermodal ubicada aproximadamente a 1 kilómetro del parque, agregando valor estratégico para empresas que requieren movimiento multimodal de carga y eficiencia logística.",
    distanceLabel: "Distancia a la estación",
    distanceBody: "Una de las relaciones parque industrial-ferrocarril más cercanas del corredor de Hermosillo.",
    areaLabel: "Área intermodal",
    areaBody: "Una plataforma intermodal de 30 hectáreas fortalece la transferencia de carga y las futuras operaciones logísticas.",
    summary:
      "Esta proximidad favorece importación, exportación, distribución regional y una mayor eficiencia de cadena de suministro para usuarios logísticos.",
    mapEyebrow: "Huella intermodal",
    mapTitle: "Área de expansión junto al ferrocarril",
    mapBody:
      "El plan maestro identifica la plataforma Intermodal FFCC y los terrenos industriales de la Fase 3 a su alrededor.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    imageAlt: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    distanceLabel: string;
    distanceBody: string;
    areaLabel: string;
    areaBody: string;
    summary: string;
    mapEyebrow: string;
    mapTitle: string;
    mapBody: string;
  }
>;

export default function IntermodalAdvantage() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const kmRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const intermodalFeatures = getIntermodalFeatures(language);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* --- Parallax background --- */
      gsap.to(bgRef.current, {
        y: -90,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Parallax orb layer --- */
      gsap.to(orbLayerRef.current, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Near layer parallax --- */
      gsap.to(nearLayerRef.current, {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* --- Left side: KM counter reveal --- */
      if (kmRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            once: true,
          },
        });

        tl.fromTo(
          kmRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );

        /* Animate counter from 0 to 1 */
        const counter = { val: 0 };
        tl.to(
          counter,
          {
            val: 1,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `~${counter.val.toFixed(1)}`;
              }
            },
          },
          "<0.2"
        );
      }

      /* --- Right side: staggered feature reveals --- */
      gsap.set(".intermodal-feat", { y: 44, opacity: 0 });
      ScrollTrigger.create({
        trigger: featuresRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          gsap.to(".intermodal-feat", {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.85,
            ease: "power3.out",
          });
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="intermodal"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-dark-900 section-shell section-fade-top section-fade-bottom vignette"
      style={
        { "--fade-from": "#080b10", "--fade-to": "#080b10" } as React.CSSProperties
      }
    >
      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-blue w-[520px] h-[520px] top-[6%] right-[-6%] opacity-35" />
        <div className="orb orb-gold w-[400px] h-[400px] bottom-[8%] left-[-4%] opacity-25" />
        <div className="orb orb-warm w-[300px] h-[300px] top-[50%] left-[30%] opacity-15" />
      </div>

      {/* Background outline text */}
      <span
        className="absolute top-[12%] left-[-2%] text-[clamp(5rem,14vw,15rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] whitespace-nowrap"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.03)" }}
        aria-hidden="true"
      >
        INTERMODAL
      </span>

      {/* Pinned viewport */}
      <div
        ref={pinRef}
        className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-dark-900 px-6 py-[clamp(110px,12vw,170px)] lg:px-[7vw]"
      >
        {/* Parallax background image + overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="relative h-[120%] w-full">
            <Image
              ref={bgRef}
              src={sectionDroneFrames.intermodal}
              alt={copy.imageAlt}
              fill
              sizes="100vw"
              className="object-cover opacity-20 will-change-transform"
            />
          </div>
          <div className="absolute inset-0 bg-dark-900/85" />
        </div>

        {/* Light sweep layer */}
        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div
            className="light-sweep"
            style={{ animationDuration: "12s", animationDelay: "1.8s" }}
          />
        </div>

        {/* Content */}
          <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          {/* Eyebrow */}
          <p className="eyebrow mb-4">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] max-w-[640px] mb-20">
            {copy.titleLead}{" "}
            <em className="italic text-gold">{copy.titleAccent}</em>
          </h2>

          {/* Two-column layout: counter left, features right */}
            <div className="relative grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-20 items-start">
            {/* Decorative connection map between columns */}
            <svg
              className="hidden lg:block absolute top-0 left-1/2 -translate-x-[60%] h-full w-[120px] pointer-events-none select-none"
              viewBox="0 0 120 500"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              {/* Vertical spine */}
              <line x1="40" y1="20" x2="40" y2="480" stroke="#c9a84c" strokeWidth="1" opacity="0.09" />
              {/* Nodes + horizontal connectors */}
              {[60, 140, 220, 300, 380].map((cy, i) => (
                <g key={i}>
                  <circle cx="40" cy={cy} r="4" fill="none" stroke="#c9a84c" strokeWidth="1.2" opacity="0.10" />
                  <circle cx="40" cy={cy} r="1.5" fill="#c9a84c" opacity="0.12" />
                  <line x1="44" y1={cy} x2="110" y2={cy} stroke="#c9a84c" strokeWidth="0.7" opacity="0.07" strokeDasharray="4 3" />
                </g>
              ))}
            </svg>
            {/* LEFT — Distance counter */}
            <div ref={kmRef}>
              {/* Decorative gauge arc behind counter */}
              <div className="relative">
                <svg
                  viewBox="0 0 300 300"
                  className="absolute -top-16 -left-12 w-[300px] h-[300px] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="150"
                    cy="150"
                    r="130"
                    fill="none"
                    stroke="#c9a84c"
                    strokeWidth="1.5"
                    strokeDasharray="817.5 272.5"
                    strokeDashoffset="136"
                    strokeLinecap="round"
                    opacity="0.11"
                  />
                  <circle
                    cx="150"
                    cy="150"
                    r="110"
                    fill="none"
                    stroke="#c9a84c"
                    strokeWidth="0.8"
                    strokeDasharray="518 174"
                    strokeDashoffset="87"
                    strokeLinecap="round"
                    opacity="0.07"
                  />
                  {/* Tick marks around the arc */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 - 90) * (Math.PI / 180);
                    const x1 = (150 + 140 * Math.cos(angle)).toFixed(4);
                    const y1 = (150 + 140 * Math.sin(angle)).toFixed(4);
                    const x2 = (150 + 146 * Math.cos(angle)).toFixed(4);
                    const y2 = (150 + 146 * Math.sin(angle)).toFixed(4);
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#c9a84c"
                        strokeWidth="1"
                        opacity="0.08"
                      />
                    );
                  })}
                </svg>
              </div>
              <div className="flex items-baseline gap-3 mb-6">
                <span
                  ref={counterRef}
                  className="font-serif text-[clamp(4.5rem,10vw,8rem)] text-gold leading-none tracking-tight"
                >
                  ~1.0
                </span>
                <span className="text-[clamp(1.5rem,3vw,2.5rem)] font-serif text-cream/60 uppercase tracking-[.15em]">
                  km
                </span>
              </div>
              <div className="w-16 h-[2px] bg-gold/40 mb-6" />
              <p className="text-base text-gray-300 leading-relaxed max-w-[460px] mb-8">
                {copy.body}
              </p>
              <div className="mb-8 max-w-[420px] border-t border-white/[0.08] pt-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-gold/70 mb-2">
                      {copy.distanceLabel}
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {copy.distanceBody}
                    </p>
                  </div>
                  <div className="border-t border-white/[0.06] pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                    <p className="text-[0.62rem] uppercase tracking-[0.24em] text-gold/70 mb-2">
                      {copy.areaLabel}
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {copy.areaBody}
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-base text-gray-300 leading-relaxed max-w-[380px]">
                {copy.summary}
              </p>
            </div>

            {/* RIGHT — Feature grid */}
            <div ref={featuresRef} className="grid gap-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
              <figure
                id="intermodal-map"
                className="intermodal-feat group scroll-mt-24 overflow-hidden border border-white/[.1] bg-dark-800 sm:col-span-2"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={referenceMaterial.intermodal}
                    alt={copy.mapTitle}
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="border-t border-white/[.08] p-5 sm:p-6">
                  <p className="mb-2 text-[0.62rem] uppercase tracking-[0.24em] text-gold">
                    {copy.mapEyebrow}
                  </p>
                  <strong className="block font-serif text-xl text-cream sm:text-2xl">
                    {copy.mapTitle}
                  </strong>
                  <span className="mt-2 block max-w-[640px] text-sm leading-relaxed text-gray-300">
                    {copy.mapBody}
                  </span>
                </figcaption>
              </figure>

              {intermodalFeatures.map((item, i) => (
                <div
                  key={i}
                  className="intermodal-feat group relative overflow-hidden pl-6"
                >
                  <div className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-gold/45 to-transparent" />
                  <div className="absolute inset-y-2 right-0 w-[32%] overflow-hidden pointer-events-none">
                    <Image
                      src={featureImages[i]}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 16vw, 32vw"
                      className="object-cover opacity-[0.14] transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-l from-dark-900/15 via-dark-900/50 to-dark-900" />
                  </div>
                  <svg
                    className="absolute right-4 top-4 h-16 w-16 pointer-events-none text-gold/15"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="46" cy="18" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="32" cy="46" r="4" stroke="currentColor" strokeWidth="1.2" />
                    <path d="M22 18H42M20 21L29 42M44 21L35 42" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
                  </svg>
                  {/* Gold serif number as visual marker */}
                  <span className="relative block font-serif text-[2rem] text-gold/50 leading-none mb-3 transition-colors duration-300 group-hover:text-gold/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative w-8 h-[1px] bg-gold/20 mb-4 transition-all duration-500 group-hover:w-12 group-hover:bg-gold/40" />
                  <strong className="relative block font-serif text-lg text-cream mb-2 max-w-[220px]">
                    {item.title}
                  </strong>
                  <span className="relative text-sm text-gray-400 leading-relaxed block max-w-[240px]">
                    {item.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative rail tracks at bottom */}
          <svg
            className="absolute bottom-6 left-0 w-full h-[30px] pointer-events-none select-none"
            viewBox="0 0 1400 30"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Two parallel rails */}
            <line x1="0" y1="10" x2="1400" y2="10" stroke="#c9a84c" strokeWidth="1.2" opacity="0.04" />
            <line x1="0" y1="20" x2="1400" y2="20" stroke="#c9a84c" strokeWidth="1.2" opacity="0.04" />
            {/* Cross-ties */}
            {[...Array(70)].map((_, i) => (
              <line
                key={i}
                x1={i * 20 + 10}
                y1="8"
                x2={i * 20 + 10}
                y2="22"
                stroke="#c9a84c"
                strokeWidth="0.8"
                opacity="0.04"
              />
            ))}
          </svg>

        </div>
      </div>
    </section>
  );
}
