"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutItems } from "@/lib/siteContent";

gsap.registerPlugin(ScrollTrigger);
const totalPanels = aboutItems.length;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const desktopPanelsRef = useRef<(HTMLElement | null)[]>([]);
  const mobilePanelsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* --- Intro heading reveal --- */
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: introRef.current,
              start: "top 85%",
            },
          }
        );
      }

      /* --- Horizontal scroll (desktop) --- */
      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        if (!pinRef.current) return;

        const panels = desktopPanelsRef.current.filter(
          (panel): panel is HTMLElement => panel !== null
        );
        if (!panels.length) return;

        gsap.set(panels, { autoAlpha: 0, yPercent: 8, scale: 0.985 });
        gsap.set(panels[0], { autoAlpha: 1, yPercent: 0, scale: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${Math.max(totalPanels - 1, 1) * window.innerHeight * 0.78}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${self.progress * 100}%`;
              }
            },
          },
        });

        panels.forEach((panel, i) => {
          if (i === panels.length - 1) return;
          const nextPanel = panels[i + 1];
          const currentContent = panel.querySelector("[data-panel-content]");
          const nextContent = nextPanel.querySelector("[data-panel-content]");

          tl.to(
            panel,
            {
              autoAlpha: 0,
              yPercent: -8,
              scale: 0.97,
              duration: 0.9,
              ease: "power2.inOut",
            },
            i
          )
            .fromTo(
              nextPanel,
              { autoAlpha: 0, yPercent: 10, scale: 1.03 },
              {
                autoAlpha: 1,
                yPercent: 0,
                scale: 1,
                duration: 0.9,
                ease: "power2.out",
              },
              i + 0.08
            );

          if (currentContent) {
            tl.to(
              currentContent,
              {
                y: -24,
                opacity: 0,
                duration: 0.6,
                ease: "power2.inOut",
              },
              i
            );
          }

          if (nextContent) {
            tl.fromTo(
              nextContent,
              { y: 30, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
              },
              i + 0.18
            );
          }
        });
      });

      /* --- Mobile: simple stagger reveal --- */
      mm.add("(max-width: 768px)", () => {
        mobilePanelsRef.current.forEach((panel) => {
          if (!panel) return;
          gsap.fromTo(
            panel,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 85%",
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-dark-900 section-shell section-fade-bottom"
      style={{ "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      {/* ── Intro block (scrolls away normally) ── */}
      <div
        ref={introRef}
        className="relative z-10 max-w-[820px] mx-auto text-center pt-[clamp(100px,14vw,200px)] pb-[clamp(60px,8vw,120px)] px-6 lg:px-[7vw] opacity-0"
      >
        <p className="eyebrow">About The Park</p>
        <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] mt-4">
          From automotive origin to a{" "}
          <em className="italic text-gold not-italic font-serif">diversified</em>{" "}
          industrial, logistics and distribution platform.
        </h2>
        <p className="text-base text-gray-400 leading-relaxed mt-6 max-w-[620px] mx-auto">
          Dynatech Sur nació como parte del crecimiento industrial de Hermosillo.
          Hoy su vocación va más allá del sector automotriz, consolidándose como
          plataforma ideal para logística, distribución, manufactura y operaciones
          industriales diversas.
        </p>
      </div>

      {/* ── Cinematic stage (desktop) ── */}
      <div
        ref={pinRef}
        className="relative hidden min-[769px]:block overflow-hidden"
        style={{ height: "100vh" }}
      >
        <div className="absolute inset-x-0 top-8 z-20 px-6 lg:px-[7vw]">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex items-center justify-between gap-8 border-t border-white/[.08] pt-4">
              <p className="text-[0.68rem] uppercase tracking-[0.28em] text-gold/70">
                Park Evolution
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-gray-500">
                Four chapters
              </p>
            </div>
          </div>
        </div>

        <div className="relative h-full">
          {aboutItems.map((item, i) => (
            <div
              key={item.num}
              ref={(el) => { desktopPanelsRef.current[i] = el; }}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: totalPanels - i }}
            >
              <div className="absolute inset-0">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={i === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-900/96 via-dark-900/78 to-dark-900/38" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.18),transparent_36%)]" />
              </div>

              <span
                className="absolute right-[8%] top-1/2 -translate-y-1/2 font-serif text-transparent leading-none pointer-events-none select-none"
                style={{
                  fontSize: "clamp(10rem, 18vw, 20rem)",
                  WebkitTextStroke: "2px rgba(201,168,76,0.14)",
                }}
                aria-hidden="true"
              >
                {item.num}
              </span>

              <div
                data-panel-content
                className="relative z-10 flex h-full items-center px-6 lg:px-[7vw]"
              >
                <div className="mx-auto grid w-full max-w-[1200px] grid-cols-[120px_minmax(0,640px)] items-center gap-10">
                  <div className="pt-3">
                    <span className="block font-serif text-[clamp(3.4rem,5vw,5.4rem)] leading-none text-gold/85">
                      {item.num}
                    </span>
                    <div className="mt-6 h-24 w-px bg-gradient-to-b from-gold/65 via-gold/20 to-transparent" />
                  </div>

                  <div className="max-w-[640px]">
                    <p className="mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-gold/65">
                      About The Park
                    </p>
                    <h3 className="mb-6 font-serif text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.08] text-cream">
                      {item.title}
                    </h3>
                    <p className="max-w-[560px] text-base leading-relaxed text-gray-300 lg:text-lg">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[.06] z-20">
          <div
            ref={progressBarRef}
            className="h-full bg-gold/70 transition-none"
            style={{ width: "0%" }}
          />
        </div>
      </div>

      {/* ── Mobile fallback ── */}
      <div className="min-[769px]:hidden space-y-6 px-6 pb-[clamp(60px,10vw,120px)]">
        {aboutItems.map((item, i) => (
          <article
            key={item.num}
            ref={(el) => { mobilePanelsRef.current[i] = el; }}
            className="relative overflow-hidden border border-white/[.07] bg-dark-800/60 backdrop-blur-sm"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={item.img}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
              <span
                className="absolute bottom-3 right-4 font-serif text-gold/15 text-[clamp(3rem,12vw,5rem)] leading-none"
                aria-hidden="true"
              >
                {item.num}
              </span>
            </div>
            <div className="p-6">
              <div className="w-8 h-[2px] bg-gold mb-4" />
              <h3 className="font-serif text-[clamp(1.35rem,5.2vw,1.9rem)] text-cream mb-3">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
