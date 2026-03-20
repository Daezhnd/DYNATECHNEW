"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { visionText, logisticsHighlights } from "@/lib/siteContent";

gsap.registerPlugin(ScrollTrigger);

/* ── Stats data for the visual break row ── */
const logisticsStats = [
  { value: 5, suffix: "+", label: "Logistics & Distribution\nCompanies" },
  { value: null, suffix: "", label: "Amazon\nFulfillment Center", isText: true },
  { value: null, suffix: "", label: "Regional &\nCross-Border Reach", isText: true },
  { value: null, suffix: "", label: "E-commerce &\nWarehousing Ready", isText: true },
] as const;

const statImages = [
  "/reference-frames/industrial-spanish.jpg",
  "/reference-frames/industrial-english.jpg",
  "/reference-frames/phase-2.jpg",
  "/reference-frames/residential.jpg",
] as const;

const highlightVisuals = [
  {
    metric: "Warehousing",
    detail: "Built for distribution throughput",
    image: "/reference-frames/industrial-english.jpg",
  },
  {
    metric: "Anchor signal",
    detail: "Confidence from existing operators",
    image: "/reference-frames/phase-2.jpg",
  },
  {
    metric: "Fulfillment",
    detail: "Regional delivery potential",
    image: "/reference-frames/residential.jpg",
  },
  {
    metric: "Border reach",
    detail: "Northern Mexico and US corridors",
    image: "/reference-frames/industrial-spanish.jpg",
  },
  {
    metric: "Rail aligned",
    detail: "Multimodal freight strategy",
    image: "/reference-frames/phase-2.jpg",
  },
] as const;

export default function LogisticsConnectivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const statsRowRef = useRef<HTMLDivElement>(null);
  const highlightsPinRef = useRef<HTMLDivElement>(null);
  const highlightPanelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;
    const mm = gsap.matchMedia();

    /* ── Split vision text into word spans ── */
    const rawWords = visionText.split(/\s+/);
    textRef.current.innerHTML = rawWords
      .map((w) => `<span class="word-char">${w}</span>`)
      .join(" ");

    const words = textRef.current.querySelectorAll<HTMLElement>(".word-char");

    const ctx = gsap.context(() => {
      /* ── Parallax layers ── */
      gsap.to(bgLayerRef.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(orbLayerRef.current, {
        y: -56,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(nearLayerRef.current, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ── Pinned scroll-driven word highlight ── */
      ScrollTrigger.create({
        trigger: ".logistics-pin",
        start: "top top",
        end: "+=250%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const total = words.length;
          const litCount = Math.round(progress * total);
          words.forEach((w, i) => {
            if (i < litCount) {
              w.classList.add("lit");
            } else {
              w.classList.remove("lit");
            }
          });
        },
      });

      /* ── Stats row animation ── */
      const statCards = statsRowRef.current?.querySelectorAll(".logistics-stat-card");
      if (statCards && statCards.length) {
        gsap.set(statCards, { y: 60, opacity: 0, scale: 0.92 });
        ScrollTrigger.create({
          trigger: statsRowRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(statCards, {
              y: 0,
              opacity: 1,
              scale: 1,
              stagger: 0.12,
              duration: 1,
              ease: "power3.out",
            });

            /* Counter animation for numeric stats */
            const counterEls = statsRowRef.current?.querySelectorAll(".logistics-stat-counter");
            counterEls?.forEach((el) => {
              const target = Number(el.getAttribute("data-target"));
              if (!target) return;
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 2,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = Math.round(obj.val).toString();
                },
              });
            });
          },
        });
      }

      /* ── Stats divider line animation ── */
      const statDivider = statsRowRef.current?.querySelector(".stats-divider-line");
      if (statDivider) {
        gsap.set(statDivider, { scaleX: 0 });
        ScrollTrigger.create({
          trigger: statsRowRef.current,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(statDivider, {
              scaleX: 1,
              duration: 1.4,
              ease: "power3.inOut",
              delay: 0.3,
            });
          },
        });
      }

      /* ── Cinematic stage highlights ── */
      mm.add("(min-width: 1024px)", () => {
        if (!highlightsPinRef.current) return;
        const panels = highlightPanelsRef.current.filter(
          (panel): panel is HTMLDivElement => panel !== null
        );
        if (!panels.length) return;

        gsap.set(panels, { autoAlpha: 0, yPercent: 8, scale: 0.985 });
        gsap.set(panels[0], { autoAlpha: 1, yPercent: 0, scale: 1 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: highlightsPinRef.current,
            start: "top top",
            end: () => `+=${Math.max(panels.length - 1, 1) * window.innerHeight * 0.75}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
            },
          },
        });

        panels.forEach((panel, i) => {
          if (i === panels.length - 1) return;
          const nextPanel = panels[i + 1];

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
          ).fromTo(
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
        });
      });

      mm.add("(max-width: 1023px)", () => {
        const cards = sectionRef.current?.querySelectorAll(".hl-mobile-card");
        cards?.forEach((card) => {
          gsap.fromTo(
            card,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="logistics"
      ref={sectionRef}
      className="relative bg-dark-900 section-shell section-fade-top section-fade-bottom vignette"
      style={
        { "--fade-from": "#080b10", "--fade-to": "#0e1219" } as React.CSSProperties
      }
    >
      {/* ── Ambient background image overlay ── */}
      <div ref={bgLayerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="/reference-frames/industrial-english.jpg"
          alt=""
          className="w-full h-full object-cover opacity-[0.035]"
        />
      </div>

      {/* ── Parallax orbs ── */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[700px] h-[700px] top-[15%] left-[55%] -translate-x-1/2 opacity-35" />
        <div className="orb orb-warm w-[420px] h-[420px] bottom-[10%] left-[10%] opacity-25" />
        <div className="orb orb-gold w-[300px] h-[300px] top-[60%] right-[-5%] opacity-20" />
      </div>

      {/* ── Light sweep ── */}
      <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
        <div
          className="light-sweep"
          style={{ animationDuration: "14s", animationDelay: "0.3s" }}
        />
        <div
          className="light-sweep"
          style={{ animationDuration: "19s", animationDelay: "6s" }}
        />
      </div>

      {/* ── Outline background text ── */}
      <span
        className="absolute top-[6%] left-[-3%] text-[clamp(5rem,16vw,18rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] whitespace-nowrap"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.025)" }}
        aria-hidden="true"
      >
        LOGISTICS
      </span>
      <span
        className="absolute bottom-[12%] right-[-2%] text-[clamp(4rem,12vw,14rem)] font-serif text-transparent leading-none pointer-events-none select-none z-[1] whitespace-nowrap"
        style={{ WebkitTextStroke: "1px rgba(201,168,76,.02)" }}
        aria-hidden="true"
      >
        CONNECTIVITY
      </span>

      {/* ══════════════════════════════════════════════
          PINNED SCROLL — Word-by-word highlight
      ══════════════════════════════════════════════ */}
      <div className="logistics-pin">
        <div className="flex min-h-screen items-center justify-center px-6 lg:px-[10vw] relative z-[3]">
          <div className="max-w-[960px] text-center">
            <p className="eyebrow mb-4 tracking-[.25em]">
              Logistics &amp; Market Connectivity
            </p>
            <h2 className="font-serif text-[clamp(1.4rem,3vw,2.4rem)] text-cream/60 leading-[1.3] mb-10">
              Logistics Platform with Regional and Cross-Border Reach
            </h2>
            <p
              ref={textRef}
              className="font-serif text-[clamp(1.6rem,3.8vw,3.2rem)] leading-[1.4] tracking-[-.01em]"
            />
            <div className="mt-14 opacity-25">
              <svg
                className="mx-auto animate-bounce"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c9a84c"
                strokeWidth="1.5"
              >
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          STATS ROW — Full-width visual break moment
      ══════════════════════════════════════════════ */}
      <div
        ref={statsRowRef}
        className="relative z-[3] px-6 lg:px-[5vw] pt-[clamp(60px,8vw,120px)] pb-[clamp(40px,5vw,80px)]"
      >
        {/* Top gold divider line */}
        <div className="max-w-[1100px] mx-auto mb-[clamp(40px,5vw,72px)]">
          <div
            className="stats-divider-line h-px w-full origin-left"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(201,168,76,.5) 20%, rgba(201,168,76,.5) 80%, transparent 100%)",
            }}
          />
        </div>

        {/* Stats grid */}
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {logisticsStats.map((stat, i) => (
            <div
              key={i}
              className="logistics-stat-card group relative text-center px-4 py-8 lg:py-10 border-l border-white/[.06] first:border-l-0"
            >
              <div className="absolute inset-x-6 bottom-0 top-8 overflow-hidden pointer-events-none">
                <img
                  src={statImages[i]}
                  alt=""
                  className="h-full w-full object-cover opacity-[0.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/85 to-transparent" />
              </div>

              <div className="mx-auto mb-5 h-px w-10 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

              {/* Value */}
              <div className="relative mb-3">
                {stat.value !== null ? (
                  <span className="font-serif text-[clamp(2.4rem,5vw,3.8rem)] leading-none text-gold tracking-tight">
                    <span
                      className="logistics-stat-counter"
                      data-target={stat.value}
                    >
                      0
                    </span>
                    <span className="text-gold/70">{stat.suffix}</span>
                  </span>
                ) : (
                  <span className="inline-block w-3 h-3 rounded-full bg-gold/40 border border-gold/60" />
                )}
              </div>

              {/* Label */}
              <span className="relative block font-serif text-[clamp(0.85rem,1.3vw,1.1rem)] text-cream/80 leading-snug whitespace-pre-line">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom gold divider line */}
        <div className="max-w-[1100px] mx-auto mt-[clamp(40px,5vw,72px)]">
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(201,168,76,.25) 20%, rgba(201,168,76,.25) 80%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          LOGISTICS HIGHLIGHTS — Cinematic Stage
      ══════════════════════════════════════════════ */}
      <div
        ref={highlightsPinRef}
        className="relative z-[3] overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Fixed heading overlay */}
        <div className="absolute top-0 left-0 w-full z-10 px-6 lg:px-[7vw] pt-[clamp(32px,4vw,56px)]">
          <p className="eyebrow mb-3 tracking-[.25em]">Key Strengths</p>
          <h3 className="font-serif text-[clamp(1.5rem,3vw,2.6rem)] text-cream leading-[1.15]">
            Why this location{" "}
            <em className="italic text-gold">delivers</em>
          </h3>
        </div>

        <div className="relative hidden min-[1024px]:block h-screen">
          {logisticsHighlights.map((item, i) => (
            <div
              key={item.title}
              ref={(el) => {
                highlightPanelsRef.current[i] = el;
              }}
              className="absolute inset-0 overflow-hidden"
              style={{ zIndex: logisticsHighlights.length - i }}
            >
              <div className="absolute inset-0">
                <img
                  src={highlightVisuals[i].image}
                  alt=""
                  className="h-full w-full object-cover opacity-[0.18]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-900/97 via-dark-900/82 to-dark-900/38" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.18),transparent_42%)]" />
              </div>

              <div className="relative flex h-full items-center px-6 lg:px-[7vw] pt-[clamp(130px,14vw,180px)] pb-[clamp(60px,6vw,80px)]">
                <div className="mx-auto grid w-full max-w-[1200px] items-end gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
                  <div className="max-w-[620px]">
                    <div className="mb-5 flex items-center gap-4">
                      <span
                        className="block font-serif leading-none text-gold/22 select-none"
                        style={{ fontSize: "clamp(5rem,8vw,8rem)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="h-px w-20 bg-gradient-to-r from-gold/65 to-transparent" />
                    </div>

                    <p className="mb-3 text-[0.72rem] uppercase tracking-[0.28em] text-gold/65">
                      {highlightVisuals[i].metric}
                    </p>
                    <h4 className="font-serif text-[clamp(2rem,3.5vw,3rem)] text-cream leading-[1.08] mb-5">
                      {item.title}
                    </h4>
                    <p className="text-[clamp(0.96rem,1.25vw,1.08rem)] leading-relaxed text-gray-300 max-w-[560px]">
                      {item.sub}
                    </p>
                  </div>

                  <div className="lg:justify-self-end lg:w-[320px]">
                    <div className="relative h-[260px] overflow-hidden">
                      <img
                        src={highlightVisuals[i].image}
                        alt=""
                        className="h-full w-full object-cover opacity-55"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/18 to-transparent" />
                      <svg
                        className="absolute right-4 top-4 h-20 w-20 text-gold/20"
                        viewBox="0 0 80 80"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect x="10" y="10" width="60" height="60" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                        <path d="M10 26H70M10 42H70M10 58H70M26 10V70M42 10V70M58 10V70" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
                      </svg>
                    </div>
                    <p className="mt-5 text-[0.65rem] uppercase tracking-[0.22em] text-gold/65">
                      Market signal
                    </p>
                    <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                      {highlightVisuals[i].detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-[3] space-y-12 px-6 pt-[clamp(130px,14vw,180px)] pb-[clamp(60px,10vw,100px)] min-[1024px]:hidden">
          {logisticsHighlights.map((item, i) => (
            <article key={item.title} className="hl-mobile-card relative overflow-hidden border-t border-white/[.08] pt-6">
              <div className="absolute inset-x-0 top-0 h-[220px] overflow-hidden pointer-events-none">
                <img
                  src={highlightVisuals[i].image}
                  alt=""
                  className="h-full w-full object-cover opacity-[0.16]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
              </div>
              <div className="relative">
                <span className="block font-serif text-[4.2rem] leading-none text-gold/20 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mb-2 text-[0.68rem] uppercase tracking-[0.24em] text-gold/65">
                  {highlightVisuals[i].metric}
                </p>
                <h4 className="font-serif text-[1.7rem] text-cream leading-[1.1] mb-4">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-gray-300 mb-5">
                  {item.sub}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
                  {highlightVisuals[i].detail}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] z-10">
          <div
            ref={progressBarRef}
            className="h-full origin-left"
            style={{
              transform: "scaleX(0)",
              background:
                "linear-gradient(90deg, rgba(201,168,76,.6) 0%, rgba(201,168,76,.3) 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
