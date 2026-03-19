"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlowSeparator from "@/components/ui/GlowSeparator";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = [
  { label: "Email", value: "info@dynatechsur.com", href: "mailto:info@dynatechsur.com" },
  { label: "Phone", value: "+52 (662) 123-4567", href: "tel:+526621234567" },
  { label: "Location", value: "Hermosillo, Sonora, Mexico" },
  { label: "Office Hours", value: "Mon-Fri 9:00-18:00 (GMT-7)" },
];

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
      style={{ "--fade-from": "#0b121b", "--fade-to": "#080b10" } as CSSProperties}
    >
      {/* Ambient background */}
      <div ref={bgLayerRef} className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&q=60"
          alt=""
          className="w-full h-full object-cover opacity-[0.08]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-900/90 to-dark-900" />
      </div>

      {/* Ambient orbs */}
      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold w-[520px] h-[520px] top-[-12%] right-[7%] opacity-60" />
        <div className="orb orb-blue w-[420px] h-[420px] bottom-[-8%] left-[10%] opacity-45" />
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
          <div className="relative rounded-[24px] border border-white/[.04] bg-dark-900/70 p-[clamp(28px,4vw,48px)] backdrop-blur-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-10" aria-hidden="true" />
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-[360px] h-[360px] border border-gold/30 rounded-full opacity-40 blur-3xl" aria-hidden="true" />
            <div className="relative z-10">
              <p className="eyebrow">Get Started</p>
              <h2 className="font-serif text-[clamp(2rem,4vw,3.4rem)] text-cream leading-[1.15] mb-5">
                Schedule a <em className="italic text-gold">Visit</em>
              </h2>
              <p className="text-sm leading-relaxed mb-10 max-w-[420px]">
                Discover how Dynatech Sur can support your industrial expansion. Our team is ready to show you the future of manufacturing in Northern Mexico.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/[.06] bg-white/[.02] p-4">
                    <span className="block text-[.6rem] uppercase tracking-[.18em] text-gray-500 mb-1">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-cream hover:text-gold transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-cream">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4 text-[.65rem] tracking-[.3em] uppercase text-gray-500">
                <span className="h-px flex-1 bg-white/15" />
                24h RESPONSE
                <span className="h-px flex-1 bg-white/15" />
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form
            id="contactForm"
            onSubmit={handleSubmit}
            className="relative rounded-[24px] border border-white/[.05] bg-dark-800/80 p-[clamp(28px,4vw,48px)] backdrop-blur-xl"
          >
            <div className="absolute inset-0 border border-white/[.03] rounded-[24px] pointer-events-none" aria-hidden="true" />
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
                  <input type="text" placeholder="Full Name" required className="form-input" />
                  <input type="email" placeholder="Business Email" required className="form-input" />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <input type="text" placeholder="Company Name" className="form-input" />
                  <input type="tel" placeholder="Phone" className="form-input" />
                </div>
                <select required className="form-input w-full text-gray-500">
                  <option value="" disabled>
                    I&apos;m interested in...
                  </option>
                  <option>Available Land</option>
                  <option>Schedule a Visit</option>
                  <option>Investment Opportunities</option>
                  <option>General Information</option>
                </select>
                <textarea placeholder="Tell us about your project" rows={4} className="form-input w-full resize-y" />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-9 py-4 bg-gold text-dark-900 font-bold text-sm tracking-wide hover:bg-gold-light transition-all cursor-pointer"
                >
                  Send Request <span>&rarr;</span>
                </button>
                <p className="text-[.7rem] text-gray-500 text-center leading-relaxed">
                  By sending this form you agree to be contacted by a Dynatech Sur representative.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
