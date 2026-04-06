"use client";

import { useEffect, useRef, useState } from "react";
import BrandLogo from "@/components/ui/BrandLogo";
import { parkShortName } from "@/lib/brand";

const navLinks = [
  { href: "#about",       label: "The Park" },
  { href: "#location",    label: "Location" },
  { href: "#infra",       label: "Infrastructure" },
  { href: "#land",        label: "Available Land" },
  { href: "#contact",     label: "Contact" },
];

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeNav = () => setMobileOpen(false);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? "bg-dark-900/90 backdrop-blur-md border-b border-white/[.04]" : ""
        }`}
      >
        <div className="max-w-[1400px] mx-auto flex items-center h-16 px-4 sm:h-20 sm:px-6 lg:px-16 gap-6">
          <a
            href="#hero"
            className="shrink-0 z-[110] flex items-center gap-3 rounded-full border border-white/[.08] bg-dark-900/55 px-3 py-2 backdrop-blur-md shadow-[0_18px_42px_rgba(0,0,0,.22)]"
          >
            <BrandLogo
              compact
              className="items-center shrink-0"
              iconClassName="w-[3rem] sm:w-[3.35rem]"
            />
            <span className="hidden min-[380px]:flex min-w-0 flex-col leading-none">
              <span className="text-[.58rem] uppercase tracking-[.28em] text-gold/75">
                Hermosillo
              </span>
              <span className="font-serif text-[.95rem] text-cream sm:text-[1.05rem]">
                {parkShortName}
              </span>
              <span className="text-[.58rem] uppercase tracking-[.24em] text-gray-400">
                Industrial Park
              </span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex gap-1 ml-auto">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link px-3.5 py-2 text-[.82rem] font-medium text-gray-300 hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden xl:inline-flex px-6 py-2.5 text-[.8rem] font-semibold text-dark-900 bg-gold hover:bg-gold-light transition-all tracking-wide shrink-0 group"
          >
            Schedule A Visit <span className="inline-block ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className={`xl:hidden ml-auto w-8 h-8 relative z-[110] ${mobileOpen ? "menu-open" : ""}`}
            aria-label="Menu"
          >
            <span className="menu-line" style={{ top: 11 }} />
            <span className="menu-line" style={{ top: 19 }} />
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`fixed inset-0 z-[105] bg-dark-900 flex flex-col items-center justify-center transition-transform duration-500 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={closeNav}
              className="font-serif text-4xl text-cream hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={closeNav} className="mt-4 px-10 py-4 bg-gold text-dark-900 font-bold text-sm tracking-wide">
            Schedule A Visit
          </a>
        </nav>
      </div>
    </>
  );
}
