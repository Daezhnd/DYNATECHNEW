"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import BrandLogo from "@/components/ui/BrandLogo";
import { getBrand } from "@/lib/brand";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    city: "Hermosillo",
    description:
      "Industrial and logistics land in Hermosillo with operating infrastructure, a clear master plan and room for long-term expansion.",
    exploreTitle: "Explore",
    quickTitle: "Quick Links",
    contactTitle: "Contact",
    exploreLinks: [
      { href: "#about", label: "Overview" },
      { href: "#location", label: "Location" },
      { href: "#infra", label: "Infrastructure" },
      { href: "#land", label: "Availability" },
    ],
    quickLinks: [
      { href: "#hero", label: "Home" },
      { href: "#masterplan", label: "Master Plan" },
      { href: "#contact", label: "Contact" },
    ],
    contactLines: [
      "Hermosillo, Sonora, MX",
      "Industrial inquiries by appointment",
      "General contact details pending approval",
    ],
  },
  es: {
    city: "Hermosillo",
    description:
      "Tierra industrial y logística en Hermosillo con infraestructura operando, plan maestro claro y espacio para crecer a largo plazo.",
    exploreTitle: "Explorar",
    quickTitle: "Accesos",
    contactTitle: "Contacto",
    exploreLinks: [
      { href: "#about", label: "Resumen" },
      { href: "#location", label: "Ubicación" },
      { href: "#infra", label: "Infraestructura" },
      { href: "#land", label: "Disponibilidad" },
    ],
    quickLinks: [
      { href: "#hero", label: "Inicio" },
      { href: "#masterplan", label: "Plan Maestro" },
      { href: "#contact", label: "Contacto" },
    ],
    contactLines: [
      "Hermosillo, Sonora, MX",
      "Atención a proyectos industriales con cita previa",
      "Datos generales de contacto pendientes de aprobación",
    ],
  },
} as const satisfies Record<
  Language,
  {
    city: string;
    description: string;
    exploreTitle: string;
    quickTitle: string;
    contactTitle: string;
    exploreLinks: { href: string; label: string }[];
    quickLinks: { href: string; label: string }[];
    contactLines: string[];
  }
>;

export default function Footer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const brand = getBrand(language);
  const copy = copyByLanguage[language];

  useEffect(() => {
    if (!wrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(wrapRef.current, {
        opacity: 0,
        y: 60,
        ease: "none",
        scrollTrigger: {
          trigger: "#contact",
          start: "bottom 95%",
          end: "bottom 30%",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer className="border-t border-white/[.07] bg-dark-800/90 px-6 pt-20 lg:px-[7vw]">
      <div ref={wrapRef}>
        <div className="grid gap-[clamp(32px,4vw,56px)] pb-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#hero" className="mb-5 inline-flex items-center gap-4">
              <BrandLogo iconClassName="w-[5rem]" />
              <span className="flex flex-col leading-none">
                <span className="text-[.62rem] uppercase tracking-[.26em] text-gold/70">
                  {copy.city}
                </span>
                <span className="font-serif text-[1.15rem] text-cream">{brand.shortName}</span>
                <span className="text-[.62rem] uppercase tracking-[.22em] text-gray-400">
                  {brand.descriptor}
                </span>
              </span>
            </a>
            <p className="max-w-[280px] text-xs leading-relaxed text-gray-400">{copy.description}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="mb-2 text-[.65rem] font-medium uppercase tracking-[.2em] text-cream">
              {copy.exploreTitle}
            </span>
            {copy.exploreLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-gray-400 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="mb-2 text-[.65rem] font-medium uppercase tracking-[.2em] text-cream">
              {copy.quickTitle}
            </span>
            {copy.quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-gray-400 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="mb-2 text-[.65rem] font-medium uppercase tracking-[.2em] text-cream">
              {copy.contactTitle}
            </span>
            {copy.contactLines.map((line) => (
              <span key={line} className="text-xs text-gray-400">
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/[.06] py-6">
          <small className="text-[.7rem] text-gray-500">&copy; 2026 {brand.fullName}</small>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-gold"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-gold"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook-f" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
