"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { sectionDroneFrames } from "@/lib/droneFrames";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Master Plan",
    titleLead: "A broader",
    titleAccent: "master-planned",
    titleTrail: "development with order and vision",
    body:
      "Dynatech South is part of a broader master-planned development with industrial, residential, service and future logistics components designed for long-term growth.",
    phases: [
      { label: "Phase 1", ha: 120, status: "Active", statusColor: "text-emerald-400" },
      { label: "Phase 2", ha: 116, status: "Planned", statusColor: "text-blue-400" },
      { label: "Phase 3", ha: 201, status: "Future", statusColor: "text-gold" },
      { label: "Intermodal", ha: 30, status: "Planned", statusColor: "text-blue-400" },
    ],
    hectares: "hectares",
    totalDevelopment: "total development",
  },
  es: {
    eyebrow: "Plan Maestro",
    titleLead: "Un desarrollo",
    titleAccent: "planeado",
    titleTrail: "con orden y visión",
    body:
      "Dynatech Sur forma parte de un desarrollo más amplio con componentes industriales, residenciales, de servicios y futura logística, pensado para crecer en el largo plazo.",
    phases: [
      { label: "Etapa 1", ha: 120, status: "Activa", statusColor: "text-emerald-400" },
      { label: "Etapa 2", ha: 116, status: "Planeada", statusColor: "text-blue-400" },
      { label: "Etapa 3", ha: 201, status: "Futura", statusColor: "text-gold" },
      { label: "Intermodal", ha: 30, status: "Planeada", statusColor: "text-blue-400" },
    ],
    hectares: "hectáreas",
    totalDevelopment: "desarrollo total",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    titleTrail: string;
    body: string;
    phases: { label: string; ha: number; status: string; statusColor: string }[];
    hectares: string;
    totalDevelopment: string;
  }
>;

export default function MasterPlan() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const phases = copy.phases;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".tl-node", { y: 40, opacity: 0 });

      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(fillRef.current, { scaleX: progress });

          dotsRef.current.forEach((dot, index) => {
            if (!dot) return;
            const threshold = (index + 0.5) / phases.length;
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

      sectionRef.current?.querySelectorAll<HTMLElement>("[data-ha]").forEach((element) => {
        const target = Number(element.dataset.ha ?? 0);
        const value = { current: 0 };
        gsap.to(value, {
          current: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 85%", once: true },
          onUpdate() {
            element.textContent = Math.round(value.current).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language, phases.length]);

  return (
    <section id="masterplan" ref={sectionRef} className="section-shell vignette relative bg-dark-800">
      <div
        ref={pinRef}
        className="timeline-pin relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-[clamp(80px,10vw,140px)] lg:px-[7vw]"
      >
        <div className="orb orb-blue left-[-5%] top-[15%] h-[500px] w-[500px] opacity-35" />
        <div className="orb orb-gold bottom-[10%] right-[5%] h-[400px] w-[400px] opacity-25" />

        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={bgRef}
            src={sectionDroneFrames.masterPlan}
            alt={copy.eyebrow}
            className="h-full w-full object-cover opacity-15 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-800/90 to-dark-800" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px]">
          <div className="mb-16 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] leading-[1.12] text-cream">
              {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>{" "}
              {copy.titleTrail}
            </h2>
            </div>
            <p className="max-w-[400px] text-sm text-gray-400">{copy.body}</p>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-[30px] h-[2px] bg-white/[.08]">
              <div
                ref={fillRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-gold"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <div className="relative grid grid-cols-2 gap-0 lg:grid-cols-4">
              {phases.map((phase, index) => (
                <div key={`${phase.label}-${index}`} className="tl-node pt-0 text-center">
                  <div
                    ref={(element) => {
                      dotsRef.current[index] = element;
                    }}
                    className={`mx-auto mb-6 h-[14px] w-[14px] rounded-full border-2 ${
                      index === 0 ? "border-gold" : "border-white/20"
                    } relative z-10 bg-dark-800 transition-colors duration-300`}
                  />
                  <span className={`text-[.6rem] font-medium uppercase tracking-[.25em] ${phase.statusColor}`}>
                    {phase.status}
                  </span>
                  <strong
                    className="mt-1 block font-serif text-[clamp(2rem,4vw,3.5rem)] leading-none text-cream"
                    data-ha={phase.ha}
                  >
                    0
                  </strong>
                  <span className="mt-1 block text-sm text-gray-500">{copy.hectares}</span>
                  <span className="mt-3 block text-xs font-medium uppercase tracking-wider text-gray-600">
                    {phase.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex items-center justify-center gap-4">
            <div className="h-[1px] w-20 bg-gold/40" />
            <span className="font-serif text-xl text-gold">467+ {copy.hectares}</span>
            <span className="text-sm text-gray-500">{copy.totalDevelopment}</span>
            <div className="h-[1px] w-20 bg-gold/40" />
          </div>
        </div>
      </div>
    </section>
  );
}
