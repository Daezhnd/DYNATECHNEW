"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import HorizontalRail from "@/components/ui/HorizontalRail";
import { sectionDroneFrames } from "@/lib/droneFrames";
import { referenceMaterial } from "@/lib/referenceMaterial";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Master Plan",
    titleLead: "A broader",
    titleAccent: "master-planned",
    titleTrail: "development with order and vision",
    body:
      "Dynatech Sur is part of a broader master-planned development with industrial, residential, service and future logistics components designed for long-term growth.",
    phases: [
      {
        label: "Phase 1",
        status: "Operating",
        statusColor: "text-emerald-400",
        summary: "Established industrial platform with operating users and installed infrastructure.",
      },
      {
        label: "Phase 2",
        status: "Planned",
        statusColor: "text-blue-400",
        summary: "Industrial expansion area prepared for the next wave of growth.",
      },
      {
        label: "Phase 3",
        status: "Future",
        statusColor: "text-gold",
        summary: "Long-term reserve for future industrial and logistics development.",
      },
      {
        label: "Intermodal Area",
        status: "Strategic",
        statusColor: "text-gold-light",
        summary: "Rail-linked logistics component tied to multimodal freight potential.",
      },
      {
        label: "Residential / Service Reserves",
        status: "Complementary",
        statusColor: "text-gray-300",
        summary: "Support uses that reinforce the broader master-planned environment.",
      },
    ],
    totalValue: "467+ ha",
    totalDevelopment: "broader master-planned development",
    planLabel: "Master plan reference",
    planTitle: "Development footprint",
    planBody:
      "Industrial phases, housing reserves and the rail-connected intermodal area within the broader plan.",
  },
  es: {
    eyebrow: "Plan Maestro",
    titleLead: "Un desarrollo",
    titleAccent: "planeado",
    titleTrail: "con orden y visión",
    body:
      "Dynatech Sur forma parte de un desarrollo más amplio con componentes industriales, residenciales, de servicios y futura logística, pensado para crecer en el largo plazo.",
    phases: [
      {
        label: "Etapa 1",
        status: "Operando",
        statusColor: "text-emerald-400",
        summary: "Plataforma industrial consolidada con usuarios en operación e infraestructura instalada.",
      },
      {
        label: "Etapa 2",
        status: "Planeada",
        statusColor: "text-blue-400",
        summary: "Área de expansión industrial preparada para la siguiente ola de crecimiento.",
      },
      {
        label: "Etapa 3",
        status: "Futura",
        statusColor: "text-gold",
        summary: "Reserva de largo plazo para desarrollo industrial y logístico futuro.",
      },
      {
        label: "Área intermodal",
        status: "Estratégica",
        statusColor: "text-gold-light",
        summary: "Componente logístico vinculado al ferrocarril y al potencial multimodal de carga.",
      },
      {
        label: "Reservas residenciales / servicios",
        status: "Complementaria",
        statusColor: "text-gray-300",
        summary: "Usos de apoyo que refuerzan el entorno integral del plan maestro.",
      },
    ],
    totalValue: "467+ ha",
    totalDevelopment: "desarrollo integral planeado",
    planLabel: "Referencia del plan maestro",
    planTitle: "Huella general del desarrollo",
    planBody:
      "Fases industriales, reservas de vivienda y el área intermodal conectada al ferrocarril dentro del plan integral.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTrail: string;
    body: string;
    phases: { label: string; status: string; statusColor: string; summary: string }[];
    totalValue: string;
    totalDevelopment: string;
    planLabel: string;
    planTitle: string;
    planBody: string;
  }
>;

export default function MasterPlan() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const phases = copy.phases;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.25,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".master-phase",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="masterplan"
      ref={sectionRef}
      className="section-shell vignette relative overflow-clip bg-dark-800"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="relative sticky top-0 h-[100svh] overflow-hidden">
          <Image
            ref={bgRef}
            src={sectionDroneFrames.masterPlan}
            alt={copy.eyebrow}
            fill
            sizes="100vw"
            className="object-cover opacity-15 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-800/90 to-dark-800" />
        </div>
      </div>

      <HorizontalRail
        label={`${copy.titleLead} ${copy.titleAccent} ${copy.titleTrail}`}
        hint={copy.eyebrow}
        trackClassName="masterplan-horizontal-track"
      >
        <div className="horizontal-rail-panel horizontal-rail-intro relative z-10 self-center md:col-span-2 xl:col-span-1">
          <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] text-cream">
              {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
              {copy.titleTrail}
            </h2>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-gray-300">{copy.body}</p>
        </div>

        <figure className="master-phase horizontal-rail-panel horizontal-rail-panel-wide relative z-10 self-center">
          <div className="relative aspect-[16/9] overflow-hidden border border-white/[.1] bg-dark-900">
            <Image
              src={referenceMaterial.masterPlan}
              alt={copy.planTitle}
              fill
              sizes="(min-width: 1280px) 52vw, (min-width: 768px) 75vw, 100vw"
              className="object-contain"
            />
          </div>
          <figcaption className="mt-5 border-l border-gold/45 pl-5">
            <p className="mb-2 text-[.62rem] uppercase tracking-[.22em] text-gold/75">
              {copy.planLabel}
            </p>
            <h3 className="font-serif text-2xl text-cream">{copy.planTitle}</h3>
            <p className="mt-2 max-w-[620px] text-sm leading-relaxed text-gray-300">
              {copy.planBody}
            </p>
          </figcaption>
        </figure>

        {phases.map((phase, index) => (
          <article
            key={`${phase.label}-${index}`}
            className="master-phase horizontal-rail-panel relative z-10 flex min-h-[390px] self-center flex-col justify-between border-l border-white/[.16] py-4 pl-7"
          >
            <div>
              <span className="font-serif text-[clamp(4.5rem,9vw,8rem)] leading-none text-white/[.07]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`mt-8 block text-[.62rem] font-medium uppercase tracking-[.25em] ${phase.statusColor}`}>
                {phase.status}
              </span>
            </div>
            <div>
              <h3 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] text-cream">
                {phase.label}
              </h3>
              <p className="mt-5 max-w-[340px] text-sm leading-relaxed text-gray-300">
                {phase.summary}
              </p>
            </div>
          </article>
        ))}

        <div className="master-phase horizontal-rail-panel relative z-10 flex min-h-[390px] self-center flex-col justify-center border-y border-gold/25 py-8">
          <span className="font-serif text-[clamp(4rem,8vw,7rem)] leading-none text-gold">
            {copy.totalValue}
          </span>
          <p className="mt-6 max-w-[360px] text-lg leading-relaxed text-cream">
            {copy.totalDevelopment}
          </p>
        </div>
      </HorizontalRail>
    </section>
  );
}
