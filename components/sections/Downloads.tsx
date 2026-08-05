"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Downloads",
    titleLead: "Documentation",
    titleAccent: "available on request",
    body:
      "A concise documentation package is available according to your project profile: master plan, available land map and a technical and infrastructure summary.",
    action: "Request Document",
    footer:
      "Documents are shared through direct contact so your team receives the latest confirmed version for its industrial or logistics requirement.",
    outlineWord: "RESOURCES",
  },
  es: {
    eyebrow: "Documentos",
    titleLead: "Documentación",
    titleAccent: "disponible bajo solicitud",
    body:
      "Ofrecemos un paquete documental sencillo según el perfil del proyecto: plan maestro, mapa de tierra disponible y resumen técnico y de infraestructura.",
    action: "Solicitar documento",
    footer:
      "Los documentos se comparten vía contacto directo para enviar la versión vigente y confirmada según el requerimiento industrial o logístico.",
    outlineWord: "DOCUMENTOS",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    action: string;
    footer: string;
    outlineWord: string;
  }
>;

const downloadsByLanguage = {
  en: [
    {
      num: "01",
      title: "Master Plan",
      description: "Clear overview of the development, including its industrial, intermodal, residential and service components.",
    },
    {
      num: "02",
      title: "Available Land Map",
      description: "Current lot references to evaluate land configuration, availability and project fit.",
    },
    {
      num: "03",
      title: "Technical & Infrastructure Summary",
      description: "Confirmed site data covering utilities, power capacity, water and sewer, natural gas, dual-redundant fiber, roads and operational connectivity.",
    },
  ],
  es: [
    {
      num: "01",
      title: "Plan Maestro",
      description: "Vista clara del desarrollo y sus componentes industriales, intermodales, residenciales y de servicios.",
    },
    {
      num: "02",
      title: "Mapa de Tierra Disponible",
      description: "Referencias vigentes para evaluar configuración de lotes, disponibilidad y ajuste al proyecto.",
    },
    {
      num: "03",
      title: "Resumen Técnico y de Infraestructura",
      description: "Datos confirmados del sitio: servicios, capacidad eléctrica, agua y drenaje, gas natural, fibra con doble redundancia, vialidades y conectividad operativa.",
    },
  ],
} as const satisfies Record<
  Language,
  { num: string; title: string; description: string }[]
>;

export default function Downloads() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const downloads = downloadsByLanguage[language];

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Parallax layers ── */
      gsap.to(".dl-outline-text", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".dl-orb-layer", {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".dl-near-layer", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── Header reveal ── */
      gsap.from(".dl-header-block", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".dl-header-block",
          start: "top 85%",
          once: true,
        },
      });

      /* ── Staggered row reveals ── */
      const rows = gsap.utils.toArray<HTMLElement>(".dl-row");

      rows.forEach((row, i) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            once: true,
          },
        });
      });

      /* ── Gold accent line draw-in ── */
      rows.forEach((row) => {
        const line = row.querySelector(".dl-accent-line");
        if (!line) return;
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
            once: true,
          },
        });
      });

      /* ── Footer note reveal ── */
      gsap.from(".dl-footer-note", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".dl-footer-note",
          start: "top 92%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="downloads"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden vignette section-shell section-fade-top section-fade-bottom"
      style={
        {
          "--fade-from": "#080b10",
          "--fade-to": "#0e1219",
        } as React.CSSProperties
      }
    >
      {/* ── Ambient orbs ── */}
      <div className="dl-orb-layer absolute inset-0 pointer-events-none will-change-transform">
        <div className="orb orb-gold w-[480px] h-[480px] top-[12%] left-[62%] opacity-[0.12]" />
        <div className="orb orb-warm w-[280px] h-[280px] bottom-[18%] left-[8%] opacity-[0.15]" />
      </div>

      {/* ── RESOURCES outline text ── */}
      <span
        className="dl-outline-text absolute top-[8%] right-[-4%] text-[clamp(5rem,14vw,15rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] will-change-transform"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.025)" }}
        aria-hidden="true"
      >
        {copy.outlineWord}
      </span>

      {/* ── Light sweep ── */}
      <div className="dl-near-layer absolute inset-0 pointer-events-none will-change-transform">
        <div
          className="light-sweep"
          style={{ animationDuration: "13s", animationDelay: "0.8s" }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full px-6 lg:px-[7vw] py-[clamp(100px,14vw,200px)]">
        <div className="max-w-[1100px] mx-auto">
          {/* Header */}
          <div className="dl-header-block max-w-[640px] mb-16">
            <p className="eyebrow text-gold-light">{copy.eyebrow}</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] mb-5">
              {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
            </h2>
            <p className="text-base text-gray-400 leading-relaxed max-w-[520px]">
              {copy.body}
            </p>
          </div>

          {/* ── Download rows ── */}
          <div className="flex flex-col">
            {downloads.map((item, i) => (
              <div
                key={item.num}
                className="dl-row group relative py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-8"
              >
                {/* Top separator line — gold accent that draws in */}
                {i === 0 && (
                  <div className="dl-accent-line absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-gold/40 via-gold/20 to-transparent" />
                )}
                {/* Bottom separator */}
                <div className="dl-accent-line absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold/40 via-gold/20 to-transparent" />

                {/* Number */}
                <span className="font-serif text-[2.8rem] md:text-[3.4rem] leading-none text-gold/[.15] shrink-0 select-none tracking-tight transition-colors duration-500 group-hover:text-gold/[.30] w-[4.5rem]">
                  {item.num}
                </span>

                {/* Title + description */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-lg md:text-[1.3rem] text-cream leading-snug mb-1.5 transition-colors duration-500 group-hover:text-gold">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-[0.9rem] leading-relaxed text-gray-300 max-w-[620px]">
                    {item.description}
                  </p>
                </div>

                {/* Action link */}
                <a
                  href="#contact"
                  aria-label={`${copy.action}: ${item.title}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-sm uppercase tracking-wide text-gray-400 transition-colors duration-500 group-hover:text-gold"
                >
                  <span className="font-medium">{copy.action}</span>
                  {/* Arrow SVG */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  >
                    <path
                      d="M3.5 9h11m0 0L10 4.5M14.5 9L10 13.5"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* ── Footer note ── */}
          <p className="dl-footer-note mt-14 text-sm text-gray-400 leading-relaxed max-w-[620px] border-l border-gold/20 pl-5">
            {copy.footer}
          </p>
        </div>
      </div>
    </section>
  );
}
