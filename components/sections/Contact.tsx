"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlowSeparator from "@/components/ui/GlowSeparator";
import { contactHighlights } from "@/lib/siteContent";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgLayerRef.current, {
        y: -64,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(orbLayerRef.current, {
        y: -38,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(nearLayerRef.current, {
        y: -22,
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
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden section-shell section-fade-top section-fade-bottom vignette"
      style={{ "--fade-from": "#121b27", "--fade-to": "#0c1118" } as CSSProperties}
    >
      {/* Ambient background */}
      <div ref={bgLayerRef} className="absolute inset-0 pointer-events-none">
        <img
          src="/reference-frames/residential.jpg"
          alt=""
          className="w-full h-full object-cover opacity-[0.12]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800/88 via-dark-800/70 to-dark-900/92" />
      </div>

      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[520px] h-[520px] top-[-12%] right-[7%] opacity-68" />
        <div className="orb orb-blue w-[420px] h-[420px] bottom-[-8%] left-[10%] opacity-52" />
      </div>
      <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="light-sweep" style={{ animationDuration: "12.8s", animationDelay: "1.8s" }} />
      </div>

      {/* Glow separators */}
      <div className="absolute top-0 left-0 right-0">
        <GlowSeparator />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <GlowSeparator />
      </div>

      <div className="relative z-10 py-[clamp(110px,16vw,220px)] px-6 lg:px-[7vw]">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-[clamp(48px,6vw,96px)] max-w-[1200px] mx-auto">
          {/* Left */}
          <div className="relative rounded-[24px] border border-white/[.08] bg-dark-800/56 p-[clamp(28px,4vw,48px)] backdrop-blur-lg overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.22)]">
            <div className="absolute inset-0 bg-gradient-to-br from-white/14 via-white/[0.03] to-transparent opacity-60" aria-hidden="true" />
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-[360px] h-[360px] border border-gold/30 rounded-full opacity-50 blur-3xl" aria-hidden="true" />
            <div className="relative z-10">
              <p className="eyebrow">Get Started</p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-cream leading-[1.15] mb-5">
                Start an <em className="italic text-gold">Industrial Inquiry</em>
              </h2>
              <p className="text-sm leading-relaxed mb-10 max-w-[420px]">
                Share your project scope and intended operation. The commercial
                package can be updated as soon as the remaining general
                information receives final approval.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {contactHighlights.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/[.08] bg-white/[.04] p-4">
                    <span className="block text-[.6rem] uppercase tracking-[.18em] text-gray-500 mb-1">
                      {item.label}
                    </span>
                    <span className="text-sm text-cream">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4 text-[.65rem] tracking-[.3em] uppercase text-gray-400">
                <span className="h-px flex-1 bg-white/20" />
                24h RESPONSE
                <span className="h-px flex-1 bg-white/20" />
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form
            id="contactForm"
            onSubmit={handleSubmit}
            className="relative rounded-[24px] border border-white/[.08] bg-dark-800/62 p-[clamp(28px,4vw,48px)] backdrop-blur-xl shadow-[0_28px_80px_rgba(0,0,0,0.18)]"
          >
            <div className="absolute inset-0 border border-white/[.04] rounded-[24px] pointer-events-none" aria-hidden="true" />
            <h3 className="font-serif text-xl text-cream mb-7 relative z-10">Request Information</h3>

            {sent ? (
              <div className="relative z-10 flex flex-col items-center justify-center py-16 text-center gap-4">
                <i className="fa-solid fa-circle-check text-gold text-4xl" />
                <p className="font-serif text-xl text-cream">Request Sent</p>
                <p className="text-sm text-gray-400">Our team will be in touch shortly.</p>
              </div>
            ) : (
              <div className="relative z-10 space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="text" placeholder="Name" required className="form-input" />
                  <input type="text" placeholder="Company" required className="form-input" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="text" placeholder="Industry" className="form-input" />
                  <input type="text" placeholder="Operation Type" className="form-input" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="text" placeholder="Lot Size Required" className="form-input" />
                  <input type="email" placeholder="Email" required className="form-input" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="tel" placeholder="Phone" className="form-input" />
                  <select required className="form-input w-full text-gray-500">
                    <option value="" disabled>
                      Main Interest
                    </option>
                    <option>Manufacturing Site</option>
                    <option>Logistics / Distribution</option>
                    <option>Warehousing / Fulfillment</option>
                    <option>Build-to-Suit Opportunity</option>
                  </select>
                </div>
                <textarea placeholder="Tell us about your project" rows={4} className="form-input w-full resize-y" />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-9 py-4 bg-gold text-dark-900 font-bold text-sm tracking-wide hover:bg-gold-light transition-all cursor-pointer"
                >
                  Send Request <span>&rarr;</span>
                </button>
                <p className="text-[.7rem] text-gray-500 text-center leading-relaxed">
                  This experience is ready for final approved contact details and
                  downloadable commercial material.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
