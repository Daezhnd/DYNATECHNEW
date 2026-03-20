"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Download items ── */
const downloads = [
  {
    num: "01",
    title: "Brochure",
    description:
      "A comprehensive overview of Dynatech Sur — vision, infrastructure, and competitive advantages in a single document.",
    action: "download" as const,
  },
  {
    num: "02",
    title: "Master Plan",
    description:
      "Detailed layout of the park including lot divisions, road network, utility corridors, and future expansion phases.",
    action: "download" as const,
  },
  {
    num: "03",
    title: "Technical Sheet",
    description:
      "Engineering specifications covering utilities capacity, structural standards, environmental compliance, and site conditions.",
    action: "request" as const,
  },
  {
    num: "04",
    title: "Available Land Map",
    description:
      "Current lot availability with dimensions, zoning, and pricing guidance for immediate and phased acquisition.",
    action: "request" as const,
  },
  {
    num: "05",
    title: "Investment Presentation",
    description:
      "Financial projections, ROI analysis, and strategic positioning data for prospective investors and corporate decision-makers.",
    action: "request" as const,
  },
];

export default function Downloads() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Parallax layers ── */
      gsap.to(".dl-outline-text", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: "#downloads",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".dl-orb-layer", {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: "#downloads",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".dl-near-layer", {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: "#downloads",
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
  }, []);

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
        RESOURCES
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
            <p className="eyebrow text-gold-light">Downloads</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] mb-5">
              Access the{" "}
              <em className="italic text-gold">complete documentation</em>
            </h2>
            <p className="text-base text-gray-400 leading-relaxed max-w-[520px]">
              Download key resources to evaluate the opportunity in detail, or
              contact our team for the full documentation package.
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
                  <p className="text-sm md:text-[0.9rem] leading-relaxed text-gray-500 max-w-[540px]">
                    {item.description}
                  </p>
                </div>

                {/* Action link */}
                <a
                  href="#contact"
                  className="shrink-0 inline-flex items-center gap-2.5 text-sm tracking-wide uppercase text-gray-400 transition-colors duration-500 group-hover:text-gold"
                >
                  <span className="font-medium">
                    {item.action === "download" ? "Download" : "Request"}
                  </span>
                  {/* Arrow SVG */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  >
                    {item.action === "download" ? (
                      /* Down arrow for downloads */
                      <path
                        d="M9 3v9m0 0l-3.5-3.5M9 12l3.5-3.5M4 15h10"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      /* Right arrow for requests */
                      <path
                        d="M3.5 9h11m0 0L10 4.5M14.5 9L10 13.5"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                  </svg>
                </a>
              </div>
            ))}
          </div>

          {/* ── Footer note ── */}
          <p className="dl-footer-note mt-14 text-sm text-gray-600 leading-relaxed max-w-[560px] border-l border-gold/20 pl-5">
            Some documents may be available upon request. Contact us for the
            complete documentation package tailored to your project requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
