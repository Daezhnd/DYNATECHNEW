"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "We are building the most advanced industrial ecosystem in Northern Mexico. A place where global manufacturers find world-class infrastructure, strategic connectivity, and a proven workforce — all ready from day one. This is not just land. This is the future of manufacturing.";

export default function Vision() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    /* Split text into word spans */
    const rawWords = TEXT.split(/\s+/);
    textRef.current.innerHTML = rawWords
      .map((w) => `<span class="word-char">${w}</span>`)
      .join(" ");

    const words = textRef.current.querySelectorAll<HTMLElement>(".word-char");

    const ctx = gsap.context(() => {
      /* Pin the vision section and scrub word highlights */
      ScrollTrigger.create({
        trigger: ".vision-pin",
        start: "top top",
        end: "+=200%",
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
      gsap.to(bgLayerRef.current, {
        y: -72,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(orbLayerRef.current, {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(nearLayerRef.current, {
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="vision" ref={sectionRef} className="relative bg-dark-900 section-shell section-fade-top section-fade-bottom vignette" style={{ "--fade-from": "#080b10", "--fade-to": "#080b10" } as React.CSSProperties}>
      {/* Subtle ambient background image */}
      <div ref={bgLayerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&q=60"
          alt=""
          className="w-full h-full object-cover opacity-[0.04]"
        />
      </div>

      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[600px] h-[600px] top-[20%] left-[50%] -translate-x-1/2 opacity-40" />
        <div className="orb orb-warm w-[350px] h-[350px] bottom-[15%] left-[15%] opacity-30" />
      </div>
      <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="light-sweep" style={{ animationDuration: "13s", animationDelay: ".5s" }} />
      </div>

      <div className="vision-pin">
        <div className="flex min-h-screen items-center justify-center px-6 lg:px-[10vw] relative z-[3]">
          <div className="max-w-[900px] text-center">
            <p className="eyebrow mb-8">Our Vision</p>
            <p
              ref={textRef}
              className="font-serif text-[clamp(1.6rem,3.8vw,3.2rem)] leading-[1.4] tracking-[-.01em]"
            />
            <div className="mt-12 opacity-30">
              <svg
                className="mx-auto animate-bounce"
                width="24"
                height="24"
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
    </section>
  );
}
