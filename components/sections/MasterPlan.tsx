"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { parkShortName } from "@/lib/brand";

gsap.registerPlugin(ScrollTrigger);

const phases = [
  { label: "Phase 1",    ha: 120, status: "Active",  statusColor: "text-emerald-400" },
  { label: "Phase 2",    ha: 116, status: "Planned", statusColor: "text-blue-400" },
  { label: "Phase 3",    ha: 201, status: "Future",  statusColor: "text-gold" },
  { label: "Intermodal", ha: 30,  status: "Planned", statusColor: "text-blue-400" },
];

export default function MasterPlan() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef     = useRef<HTMLDivElement>(null);
  const fillRef    = useRef<HTMLDivElement>(null);
  const bgRef      = useRef<HTMLImageElement>(null);
  const dotsRef    = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Set initial states for tl-node elements ── */
      gsap.set(".tl-node", { y: 40, opacity: 0 });

      /* ── Pin the entire section ── */
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;

          // Scrub the timeline fill bar
          gsap.set(fillRef.current, { scaleX: progress });

          // Toggle dot style when reached
          dotsRef.current.forEach((dot, i) => {
            if (!dot) return;
            const threshold = (i + 0.5) / phases.length;
            if (progress > threshold) {
              dot.classList.remove("border-white/20");
              dot.classList.add("border-gold");
            } else {
              dot.classList.remove("border-gold");
              dot.classList.add("border-white/20");
            }
          });
        },
      });

      /* ── Background zoom on scroll — use full range like original ── */
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.25,
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      /* ── Phase nodes stagger in on first enter ── */
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top 60%",
        once: true,
        onEnter: () => {
          gsap.to(".tl-node", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          });
        },
      });

      /* ── Count-up for each phase ── */
      sectionRef.current?.querySelectorAll<HTMLElement>("[data-ha]").forEach((el) => {
        const target = +el.dataset.ha!;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate() {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="masterplan" ref={sectionRef} className="relative bg-dark-800 section-shell vignette">
      {/* Pinned wrapper */}
      <div ref={pinRef} className="timeline-pin min-h-screen flex flex-col justify-center px-6 lg:px-[7vw] relative overflow-hidden py-[clamp(80px,10vw,140px)]">
        {/* Ambient orbs */}
        <div className="orb orb-blue w-[500px] h-[500px] top-[15%] left-[-5%] opacity-35" />
        <div className="orb orb-gold w-[400px] h-[400px] bottom-[10%] right-[5%] opacity-25" />

        {/* BG with zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={bgRef}
            src="/reference-frames/residential.jpg"
            alt="Master Plan"
            className="w-full h-full object-cover opacity-15 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-800/90 to-dark-800" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-4">
            <div>
              <p className="eyebrow">Master Plan</p>
              <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12]">
                A broader <em className="italic text-gold">master-planned</em> development with order and vision
              </h2>
            </div>
            <p className="text-sm text-gray-400 max-w-[400px]">
              {parkShortName} is part of a broader master-planned development
              with industrial, residential, service and future logistics
              components designed for long-term growth.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Track + fill */}
            <div className="absolute top-[30px] left-0 right-0 h-[2px] bg-white/[.08]">
              <div
                ref={fillRef}
                className="absolute inset-y-0 left-0 bg-gold origin-left w-full"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 relative">
              {phases.map((p, i) => (
                <div
                  key={i}
                  className="tl-node text-center pt-0"
                >
                  {/* Dot */}
                  <div
                    ref={(el) => { dotsRef.current[i] = el; }}
                    className={`w-[14px] h-[14px] rounded-full border-2 ${
                      i === 0 ? "border-gold" : "border-white/20"
                    } bg-dark-800 mx-auto mb-6 relative z-10 transition-colors duration-300`}
                  />
                  <span className={`text-[.6rem] uppercase tracking-[.25em] font-medium ${p.statusColor}`}>
                    {p.status}
                  </span>
                  <strong
                    className="block font-serif text-[clamp(2rem,4vw,3.5rem)] text-cream leading-none mt-1"
                    data-ha={p.ha}
                  >
                    0
                  </strong>
                  <span className="block text-sm text-gray-500 mt-1">hectares</span>
                  <span className="block text-xs text-gray-600 mt-3 font-medium uppercase tracking-wider">
                    {p.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center mt-16 gap-4">
            <div className="w-20 h-[1px] bg-gold/40" />
            <span className="font-serif text-xl text-gold">467+ hectares</span>
            <span className="text-sm text-gray-500">total development</span>
            <div className="w-20 h-[1px] bg-gold/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
