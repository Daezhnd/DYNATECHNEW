"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    num: "01",
    title: "Strategic Location",
    text: "Within the automotive corridor of Northern Mexico. Direct highway access and proximity to the US border. Adjacent to Ford\u2019s Hermosillo Stamping & Assembly Plant.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    alt: "Strategic Location",
  },
  {
    num: "02",
    title: "Industrial Cluster",
    text: "Global automotive suppliers already operating here \u2014 Magna, Faurecia, Martinrea, Flex-N-Gate. A robust, proven manufacturing ecosystem you can plug into.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    alt: "Industrial Cluster",
  },
  {
    num: "03",
    title: "Ready Infrastructure",
    text: "Full industrial utilities \u2014 electric substation, natural gas, fiber optic, water, heavy-duty roads, and rail spur access. All ready for immediate operation from day one.",
    img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80",
    alt: "Infrastructure",
  },
];

const totalPanels = items.length;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLSpanElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const textItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // --- Heading reveal animation ---
      if (headRef.current) {
        gsap.fromTo(
          headRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headRef.current,
              start: "top 85%",
            },
          }
        );
      }

      // --- Outline text parallax ---
      if (outlineRef.current) {
        gsap.to(outlineRef.current, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (orbLayerRef.current) {
        gsap.to(orbLayerRef.current, {
          y: -50,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (nearLayerRef.current) {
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
      }

      // --- Helper: set active item by index ---
      function setActiveItem(idx: number) {
        textItemsRef.current.forEach((el, i) => {
          if (!el) return;
          if (i === idx) {
            el.classList.add("active");
          } else {
            el.classList.remove("active");
          }
        });

        imagesRef.current.forEach((el, i) => {
          if (!el) return;
          if (i === idx) {
            el.classList.add("active");
          } else {
            el.classList.remove("active");
          }
        });

        dotsRef.current.forEach((el, i) => {
          if (!el) return;
          if (i === idx) {
            el.style.backgroundColor = "#C8A864";
          } else {
            el.style.backgroundColor = "rgba(255,255,255,0.15)";
          }
        });
      }

      // Set initial active state
      setActiveItem(0);

      // --- Pinned showcase ScrollTrigger (desktop only) ---
      const mm = gsap.matchMedia();
      mm.add("(min-width: 769px)", () => {
        ScrollTrigger.create({
          trigger: showcaseRef.current,
          start: "top 15%",
          end: () => `+=${window.innerHeight * totalPanels}`,
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            const idx = Math.min(
              Math.floor(progress * totalPanels),
              totalPanels - 1
            );
            setActiveItem(idx);
          },
        });
      });
      mm.add("(max-width: 768px)", () => {
        setActiveItem(0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-dark-900 py-[clamp(100px,14vw,200px)] px-6 lg:px-[7vw] section-shell section-fade-bottom"
      style={{ "--fade-to": "#0e1219" } as React.CSSProperties}
    >
      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[500px] h-[500px] top-[10%] left-[-10%] opacity-60" />
        <div className="orb orb-blue w-[400px] h-[400px] bottom-[5%] right-[-8%] opacity-50" />
      </div>
      <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="light-sweep" style={{ animationDuration: "12.4s", animationDelay: ".7s" }} />
      </div>

      {/* Outline background text with parallax */}
      <span
        ref={outlineRef}
        className="absolute top-[10%] right-[-5%] text-[clamp(6rem,15vw,16rem)] font-serif text-transparent leading-none pointer-events-none select-none"
        style={{ WebkitTextStroke: "1px rgba(255,255,255,.04)" }}
        aria-hidden="true"
      >
        STRATEGIC
      </span>

      {/* Heading with data-reveal */}
      <div ref={headRef} data-reveal className="max-w-[700px] mb-20 opacity-0">
        <p className="eyebrow">Why Dynatech Sur</p>
        <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12]">
          The{" "}
          <em className="italic text-gold not-italic font-serif">strategic</em>{" "}
          choice for your next industrial operation in Northern Mexico.
        </h2>
      </div>

      {/* Desktop showcase wrap — this gets pinned */}
      <div ref={showcaseRef} className="showcase-wrap hidden min-[769px]:block">
        <div className="grid lg:grid-cols-2 gap-[clamp(40px,5vw,80px)] items-start">
          {/* Left: text items */}
          <div>
            {items.map((item, i) => (
              <div
                key={i}
                ref={(el) => {
                  textItemsRef.current[i] = el;
                }}
                className={`showcase-text-item${i === 0 ? " active" : ""}`}
              >
                <span className="font-serif text-[clamp(4rem,8vw,7rem)] text-gold/10 leading-none block mb-2">
                  {item.num}
                </span>
                <h3 className="font-serif text-[clamp(1.5rem,2.5vw,2.2rem)] text-cream mb-4">
                  {item.title}
                </h3>
                <p className="text-base leading-relaxed max-w-[420px] text-gray-400">
                  {item.text}
                </p>
              </div>
            ))}

            {/* Progress dots */}
            <div className="flex gap-3 mt-10">
              {items.map((_, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    dotsRef.current[i] = el;
                  }}
                  className="showcase-dot h-1 w-8 transition-all duration-500 bg-white/15"
                />
              ))}
            </div>
          </div>

          {/* Right: images */}
          <div className="relative aspect-[4/5] overflow-hidden">
            {items.map((item, i) => (
              <img
                key={i}
                ref={(el) => {
                  imagesRef.current[i] = el;
                }}
                src={item.img}
                alt={item.alt}
                className={`showcase-img absolute inset-0 w-full h-full object-cover${
                  i === 0 ? " active" : ""
                }`}
              />
            ))}
            <div className="absolute -bottom-5 -right-5 w-1/2 h-2/5 border border-gold/30 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Mobile fallback: show all points sequentially */}
      <div className="min-[769px]:hidden space-y-8">
        {items.map((item) => (
          <article
            key={item.num}
            className="overflow-hidden border border-white/[.07] bg-dark-800/60 backdrop-blur-sm"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={item.img}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="font-serif text-[clamp(2.5rem,8vw,4rem)] text-gold/20 leading-none block mb-2">
                {item.num}
              </span>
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
