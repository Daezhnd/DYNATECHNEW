"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandLogo from "@/components/ui/BrandLogo";

gsap.registerPlugin(ScrollTrigger);

const parkLinks = [
  { href: "#about",    label: "About" },
  { href: "#ecosystem", label: "Ecosystem" },
  { href: "#location", label: "Location" },
  { href: "#infra",    label: "Infrastructure" },
  { href: "#land",     label: "Available Land" },
];
const compLinks = [
  { href: "#invest",  label: "Invest" },
  { href: "#contact", label: "Contact" },
  { href: "#masterplan", label: "Master Plan" },
];

export default function Footer() {
  const wrapRef = useRef<HTMLDivElement>(null);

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
    <footer className="border-t border-white/[.07] px-6 lg:px-[7vw] pt-20 bg-dark-800/90">
      <div ref={wrapRef}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-[clamp(32px,4vw,56px)] pb-14">
          {/* Brand */}
          <div>
            <a href="#" className="inline-flex mb-5">
              <BrandLogo iconClassName="w-[4rem]" wordmarkClassName="translate-y-[1px]" />
            </a>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[280px]">
              Industrial and logistics land in Hermosillo with operating
              infrastructure, ecosystem depth and room for long-term expansion.
            </p>
          </div>

          {/* The Park */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[.65rem] uppercase tracking-[.2em] text-cream mb-2 font-medium">The Park</span>
            {parkLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-xs text-gray-400 hover:text-gold transition-colors">{l.label}</a>
            ))}
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[.65rem] uppercase tracking-[.2em] text-cream mb-2 font-medium">Company</span>
            {compLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-xs text-gray-400 hover:text-gold transition-colors">{l.label}</a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-2.5">
            <span className="text-[.65rem] uppercase tracking-[.2em] text-cream mb-2 font-medium">Contact</span>
            <span className="text-xs text-gray-400">Hermosillo, Sonora, MX</span>
            <span className="text-xs text-gray-400">Industrial inquiries by appointment</span>
            <span className="text-xs text-gray-400">General contact details pending approval</span>
          </div>
        </div>

        <div className="flex items-center justify-between py-6 border-t border-white/[.06]">
          <small className="text-[.7rem] text-gray-500">&copy; 2026 Dynatech Sur Industrial Park</small>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in" />
            </a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors text-sm" aria-label="Facebook">
              <i className="fa-brands fa-facebook-f" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
