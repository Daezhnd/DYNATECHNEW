"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "#hero",        label: "Home" },
  { href: "#about",       label: "The Park" },
  { href: "#why",         label: "Why Dynatech" },
  { href: "#location",    label: "Location" },
  { href: "#logistics",   label: "Logistics" },
  { href: "#intermodal",  label: "Intermodal" },
  { href: "#ecosystem",   label: "Ecosystem" },
  { href: "#land",        label: "Available Land" },
  { href: "#invest",      label: "Opportunity" },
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
        <div className="max-w-[1400px] mx-auto flex items-center h-20 px-6 lg:px-16 gap-8">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 shrink-0 z-[110]">
            <span className="font-serif text-3xl text-gold leading-none">D</span>
            <span className="text-[.7rem] font-bold tracking-[.18em] text-cream uppercase leading-tight">
              DYNATECH<br /><span className="font-normal text-gold tracking-[.25em]">SUR</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-1 ml-auto">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link px-3.5 py-2 text-[.82rem] font-medium text-gray-300 hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden lg:inline-flex px-6 py-2.5 text-[.8rem] font-semibold text-dark-900 bg-gold hover:bg-gold-light transition-all tracking-wide shrink-0 group"
          >
            Contact Us <span className="inline-block ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className={`lg:hidden ml-auto w-8 h-8 relative z-[110] ${mobileOpen ? "menu-open" : ""}`}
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
            Contact Us
          </a>
        </nav>
      </div>
    </>
  );
}
