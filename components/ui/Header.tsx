"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import BrandLogo from "@/components/ui/BrandLogo";
import { getBrand } from "@/lib/brand";
import type { Language } from "@/lib/i18n";

const copyByLanguage = {
  en: {
    city: "Hermosillo",
    navLinks: [
      { href: "#about", label: "Overview" },
      { href: "#location", label: "Location" },
      { href: "#land", label: "Availability" },
      { href: "#contact", label: "Contact" },
    ],
    cta: "Schedule A Visit",
    menuLabel: "Menu",
    closeMenuLabel: "Close menu",
    switchLabel: "Language",
  },
  es: {
    city: "Hermosillo",
    navLinks: [
      { href: "#about", label: "Resumen" },
      { href: "#location", label: "Ubicación" },
      { href: "#land", label: "Disponibilidad" },
      { href: "#contact", label: "Contacto" },
    ],
    cta: "Agendar visita",
    menuLabel: "Menú",
    closeMenuLabel: "Cerrar menú",
    switchLabel: "Idioma",
  },
} as const satisfies Record<
  Language,
  {
    city: string;
    navLinks: { href: string; label: string }[];
    cta: string;
    menuLabel: string;
    closeMenuLabel: string;
    switchLabel: string;
  }
>;

function LanguageSwitch({
  language,
  setLanguage,
  label,
}: {
  language: Language;
  setLanguage: (nextLanguage: Language) => void;
  label: string;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-white/[.08] bg-dark-900/60 p-1 backdrop-blur-md"
      aria-label={label}
      role="group"
    >
      {(["en", "es"] as const).map((option) => {
        const active = option === language;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLanguage(option)}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2 text-[.65rem] font-semibold uppercase tracking-[.18em] transition-colors ${
              active
                ? "bg-gold text-dark-900"
                : "text-gray-300 hover:text-cream"
            }`}
            aria-pressed={active}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const brand = getBrand(language);
  const copy = copyByLanguage[language];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const getFocusableElements = () => [
      menuButtonRef.current,
      ...Array.from(
        mobileNavRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      ),
    ].filter((element): element is HTMLElement => Boolean(element));

    const handleMenuKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleMenuKeys);
    const focusFrame = window.requestAnimationFrame(() => {
      mobileNavRef.current?.querySelector<HTMLElement>('a[href]')?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleMenuKeys);
      previouslyFocused?.focus();
    };
  }, [mobileOpen]);

  const closeNav = () => setMobileOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? "bg-dark-900/90 border-b border-white/[.04] backdrop-blur-md" : ""
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-4 px-4 sm:h-20 sm:px-6 lg:px-16">
          <a
            href="#hero"
            className="z-[110] flex shrink-0 items-center gap-3 rounded-full border border-white/[.08] bg-dark-900/55 px-3 py-1.5 shadow-[0_18px_42px_rgba(0,0,0,.22)] backdrop-blur-md sm:gap-4 sm:px-4 sm:py-2"
          >
            <BrandLogo
              compact
              className="items-center shrink-0"
              iconClassName="!h-11 !w-auto sm:!h-14"
            />
            <span className="hidden min-[420px]:flex min-w-0 flex-col leading-none">
              <span className="text-[.58rem] uppercase tracking-[.28em] text-gold/75">
                {copy.city}
              </span>
              <span className="font-serif text-[1rem] text-cream sm:text-[1.1rem]">
                {brand.shortName}
              </span>
              <span className="text-[.58rem] uppercase tracking-[.24em] text-gray-400">
                {brand.descriptor}
              </span>
            </span>
          </a>

          <nav className="ml-auto hidden items-center gap-1 xl:flex">
            {copy.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link px-3.5 py-2 text-[.82rem] font-medium text-gray-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <LanguageSwitch
              language={language}
              setLanguage={setLanguage}
              label={copy.switchLabel}
            />
            <a
              href="#contact"
              className="group inline-flex shrink-0 bg-gold px-6 py-2.5 text-[.8rem] font-semibold tracking-wide text-dark-900 transition-all hover:bg-gold-light"
            >
              {copy.cta}
              <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>

          <div className="ml-auto flex items-center gap-3 xl:hidden">
            <LanguageSwitch
              language={language}
              setLanguage={setLanguage}
              label={copy.switchLabel}
            />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className={`relative z-[110] h-11 w-11 ${mobileOpen ? "menu-open" : ""}`}
              aria-label={mobileOpen ? copy.closeMenuLabel : copy.menuLabel}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <span className="menu-line" style={{ left: 6, right: 6, top: 16 }} />
              <span className="menu-line" style={{ left: 6, right: 6, top: 26 }} />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={mobileNavRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label={copy.menuLabel}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`fixed inset-0 z-[105] flex flex-col items-center justify-center bg-dark-900 transition-transform duration-500 ${
          mobileOpen ? "pointer-events-auto translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {copy.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeNav}
              className="inline-flex min-h-11 items-center font-serif text-4xl text-cream transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeNav}
            className="mt-4 bg-gold px-10 py-4 text-sm font-bold tracking-wide text-dark-900"
          >
            {copy.cta}
          </a>
        </nav>
      </div>
    </>
  );
}
