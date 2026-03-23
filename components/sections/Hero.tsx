"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { heroStats } from "@/lib/siteContent";
import MuxPlayer from "@/components/ui/MuxPlayer";
import BrandLogo from "@/components/ui/BrandLogo";

gsap.registerPlugin(ScrollTrigger);

/** Split a string into individual <span class="char"> elements */
function SplitText({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="char inline-block opacity-0"
          style={{
            transform: "translateY(80px) rotateX(-40deg)",
            transformOrigin: "center bottom",
          }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const midLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const splitRefs = useRef<HTMLSpanElement[]>([]);
  const heroEls = useRef<HTMLElement[]>([]);

  const addHeroEl = (el: HTMLElement | null) => {
    if (el && !heroEls.current.includes(el)) heroEls.current.push(el);
  };

  const addSplitRef = (el: HTMLSpanElement | null) => {
    if (el && !splitRefs.current.includes(el)) splitRefs.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ------------------------------------------------
         1. Hero wrap — scale down + borderRadius on scroll
         ------------------------------------------------ */
      gsap.to(wrapRef.current, {
        scale: 0.92,
        borderRadius: "24px",
        ease: "none",
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ------------------------------------------------
         2. Hero entrance — fires after 2.2s preloader delay
         ------------------------------------------------ */
      const tl = gsap.timeline({
        delay: 2.2,
        defaults: { ease: "power3.out" },
      });

      // Animate non-split hero elements (eyebrow, paragraph, buttons, stats)
      tl.fromTo(
        heroEls.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
        }
      );

      // Animate split-text characters per line
      splitRefs.current.forEach((spanEl) => {
        // Make the parent span visible, chars animate individually
        gsap.set(spanEl, { opacity: 1 });

        const chars = spanEl.querySelectorAll(".char");
        tl.to(
          chars,
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: "power4.out",
          },
          "-=0.8"
        );
      });

      /* ------------------------------------------------
         3. Image slow zoom — scale 1.15 → 1 over 14s
         ------------------------------------------------ */
      gsap.to(mediaRef.current, {
        scale: 1,
        duration: 14,
        ease: "none",
        delay: 2.2,
      });

      /* ------------------------------------------------
         4. Hero parallax — background image div moves up
         ------------------------------------------------ */
      gsap.to(parallaxRef.current, {
        y: -140,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(midLayerRef.current, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(nearLayerRef.current, {
        y: -42,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* ------------------------------------------------
         5. Counter count-up — triggered when scrolled into view
         ------------------------------------------------ */
      document
        .querySelectorAll<HTMLElement>("[data-count]")
        .forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const target = parseInt(el.dataset.count!, 10);
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 2.2,
                ease: "power2.out",
                onUpdate() {
                  el.textContent = Math.round(obj.val).toLocaleString();
                },
              });
            },
          });
        });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="heroWrap"
      ref={wrapRef}
      className="relative will-change-transform overflow-hidden"
      style={{ borderRadius: 0 }}
    >
      <section
        id="hero"
        ref={sectionRef}
        className="relative h-screen min-h-[700px] flex flex-col justify-end overflow-hidden section-shell pt-24 sm:pt-28 lg:pt-0"
      >
        {/* Background — parallax wrapper */}
        <div ref={parallaxRef} className="absolute inset-0 hero-parallax">
          <div ref={mediaRef} className="h-[120%] scale-[1.15]">
            <MuxPlayer
              playbackId="8qiGhLX3Sy3SGVYt00bU5lAV8Vr00j3JJ500lffPP8zbqA"
              title="Dynatech Sur Hero"
              videoId="dynatech-sur-hero"
              autoplayMuted
              loop
              chromeless
              className="hero-mux h-full w-full"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/78 via-dark-900/24 to-dark-900/28" />
        </div>
        <div ref={midLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="orb orb-gold w-[560px] h-[560px] -top-[26%] left-[4%] opacity-55" />
          <div className="orb orb-blue w-[460px] h-[460px] -bottom-[30%] right-[10%] opacity-42" />
          <div className="absolute inset-0 bg-[radial-gradient(72%_52%_at_50%_20%,rgba(255,255,255,.16),rgba(255,255,255,0)_74%)] opacity-40" />
        </div>
        <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
          <div className="light-sweep" style={{ animationDuration: "12s", animationDelay: "1.2s" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 lg:px-[7vw] max-w-[820px]">
          <div
            ref={addHeroEl}
            className="mb-8 hidden min-[430px]:block sm:mb-7 opacity-0"
          >
            <BrandLogo
              className="items-center"
              iconClassName="w-[2.5rem] sm:w-[3.4rem] lg:w-[6rem]"
              wordmarkClassName="translate-y-[2px]"
            />
          </div>

          {/* Eyebrow */}
          <p
            ref={addHeroEl}
            className="text-xs font-medium tracking-[.2em] uppercase text-gold mb-5 opacity-0"
          >
            Hermosillo, Sonora &mdash; Mexico
          </p>

          {/* Title with split text */}
          <h1 className="mb-5">
            <span
              ref={addSplitRef}
              className="block font-serif text-[clamp(2.5rem,6.5vw,5.5rem)] text-cream leading-[.95] opacity-0"
            >
              <SplitText text="Dynatech Sur" />
            </span>
            <span
              ref={addSplitRef}
              className="block font-serif text-[clamp(1.6rem,4vw,3.5rem)] text-gold leading-[1.1] italic opacity-0"
            >
              <SplitText text="Industrial Park" />
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={addHeroEl}
            className="text-[clamp(1rem,1.4vw,1.2rem)] text-cream/90 max-w-[600px] mb-4 leading-relaxed font-medium opacity-0"
          >
            Strategic Industrial &amp; Logistics Hub in Hermosillo, Sonora, Mexico
          </p>

          {/* Description */}
          <p
            ref={addHeroEl}
            className="text-[clamp(.9rem,1.2vw,1.05rem)] text-gray-200 max-w-[580px] mb-4 leading-relaxed opacity-0"
          >
            A world-class industrial park designed for manufacturing, logistics,
            distribution and regional connectivity.
          </p>

          {/* Key message */}
          <p
            ref={addHeroEl}
            className="text-[clamp(.8rem,1vw,.95rem)] text-gray-300 max-w-[580px] mb-8 leading-relaxed opacity-0"
          >
            Dynatech Sur is a strategic industrial platform with strong
            infrastructure, multimodal connectivity and access to key domestic
            and international markets.
          </p>

          {/* CTA Buttons */}
          <div ref={addHeroEl} className="flex gap-3 flex-wrap mb-0 opacity-0">
            <a
              href="#land"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-9 py-4 bg-gold text-dark-900 font-bold text-sm tracking-wide hover:bg-gold-light transition-all"
            >
              View Available Land
            </a>
            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-9 py-4 border border-white/28 bg-white/[0.03] text-cream text-sm font-medium hover:border-gold hover:text-gold transition-all"
            >
              Download Brochure
              <i className="fa-solid fa-file-arrow-down text-xs ml-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-9 py-4 border border-white/18 bg-white/[0.02] text-white/85 text-sm font-medium hover:border-gold hover:text-gold transition-all"
            >
              Contact Us
              <i className="fa-solid fa-arrow-right text-xs ml-1" />
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 grid grid-cols-2 gap-x-8 gap-y-6 px-6 py-7 mt-14 border-t border-white/16 bg-gradient-to-t from-dark-900/28 to-transparent sm:flex sm:flex-wrap sm:gap-[clamp(24px,5vw,72px)] lg:px-[7vw]">
          {heroStats.map((s, i) => (
            <div key={i} ref={addHeroEl} className="opacity-0">
              <strong
                className="block font-serif text-[clamp(1.6rem,3vw,2.6rem)] text-cream leading-none"
                data-count={s.value}
              >
                0
              </strong>
              <small className="text-[.7rem] text-gray-300/85 tracking-wide">
                {s.label}
              </small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
