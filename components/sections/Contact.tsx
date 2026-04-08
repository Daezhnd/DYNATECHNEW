"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import GlowSeparator from "@/components/ui/GlowSeparator";
import { sectionDroneFrames } from "@/lib/droneFrames";
import { getContactHighlights } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Get Started",
    titleLead: "Start an",
    titleAccent: "Industrial Inquiry",
    body:
      "Share your project scope and intended operation. The commercial package can be updated as soon as the remaining general information receives final approval.",
    responseTime: "24h response",
    formTitle: "Request Information",
    sentTitle: "Request Sent",
    sentBody: "Our team will be in touch shortly.",
    placeholders: {
      name: "Name",
      company: "Company",
      industry: "Industry",
      operationType: "Operation Type",
      lotSize: "Lot Size Required",
      email: "Email",
      phone: "Phone",
      mainInterest: "Main Interest",
      project: "Tell us about your project",
    },
    options: [
      "Manufacturing Site",
      "Logistics / Distribution",
      "Warehousing / Fulfillment",
      "Build-to-Suit Opportunity",
    ],
    submit: "Send Request",
    footnote:
      "This experience is ready for final approved contact details and downloadable commercial material.",
  },
  es: {
    eyebrow: "Comenzar",
    titleLead: "Inicia una",
    titleAccent: "Consulta Industrial",
    body:
      "Comparte el alcance de tu proyecto y el tipo de operación prevista. El paquete comercial puede actualizarse en cuanto la información general pendiente reciba aprobación final.",
    responseTime: "Respuesta en 24h",
    formTitle: "Solicitar información",
    sentTitle: "Solicitud enviada",
    sentBody: "Nuestro equipo se pondrá en contacto contigo pronto.",
    placeholders: {
      name: "Nombre",
      company: "Empresa",
      industry: "Industria",
      operationType: "Tipo de operación",
      lotSize: "Superficie requerida",
      email: "Correo electrónico",
      phone: "Teléfono",
      mainInterest: "Interés principal",
      project: "Cuéntanos sobre tu proyecto",
    },
    options: [
      "Sitio de manufactura",
      "Logística / Distribución",
      "Almacenamiento / Fulfillment",
      "Oportunidad build-to-suit",
    ],
    submit: "Enviar solicitud",
    footnote:
      "Esta experiencia está lista para recibir datos finales de contacto y material comercial descargable aprobado.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    body: string;
    responseTime: string;
    formTitle: string;
    sentTitle: string;
    sentBody: string;
    placeholders: {
      name: string;
      company: string;
      industry: string;
      operationType: string;
      lotSize: string;
      email: string;
      phone: string;
      mainInterest: string;
      project: string;
    };
    options: string[];
    submit: string;
    footnote: string;
  }
>;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const contactHighlights = getContactHighlights(language);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
  }, [language]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom vignette relative overflow-hidden"
      style={{ "--fade-from": "#121b27", "--fade-to": "#0c1118" } as CSSProperties}
    >
      <div ref={bgLayerRef} className="absolute inset-0 pointer-events-none">
        <img
          src={sectionDroneFrames.contact}
          alt=""
          className="h-full w-full object-cover opacity-[0.12]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800/88 via-dark-800/70 to-dark-900/92" />
      </div>

      <div ref={orbLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="orb orb-gold right-[7%] top-[-12%] h-[520px] w-[520px] opacity-68" />
        <div className="orb orb-blue bottom-[-8%] left-[10%] h-[420px] w-[420px] opacity-52" />
      </div>

      <div ref={nearLayerRef} className="absolute inset-0 pointer-events-none">
        <div className="light-sweep" style={{ animationDelay: "1.8s", animationDuration: "12.8s" }} />
      </div>

      <div className="absolute left-0 right-0 top-0">
        <GlowSeparator />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <GlowSeparator />
      </div>

      <div className="relative z-10 px-6 py-[clamp(110px,16vw,220px)] lg:px-[7vw]">
        <div className="mx-auto grid max-w-[1200px] gap-[clamp(48px,6vw,96px)] lg:grid-cols-[1fr_1.1fr]">
          <div className="relative overflow-hidden rounded-[24px] border border-white/[.08] bg-dark-800/56 p-[clamp(28px,4vw,48px)] shadow-[0_28px_80px_rgba(0,0,0,0.22)] backdrop-blur-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-white/14 via-white/[0.03] to-transparent opacity-60" aria-hidden="true" />
            <div
              className="absolute -right-16 top-1/2 h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-gold/30 opacity-50 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <p className="eyebrow">{copy.eyebrow}</p>
              <h2 className="mb-5 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.15] text-cream">
                {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
              </h2>
              <p className="mb-10 max-w-[420px] text-sm leading-relaxed">{copy.body}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {contactHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/[.08] bg-white/[.04] p-4"
                  >
                    <span className="mb-1 block text-[.6rem] uppercase tracking-[.18em] text-gray-500">
                      {item.label}
                    </span>
                    <span className="text-sm text-cream">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex items-center gap-4 text-[.65rem] uppercase tracking-[.3em] text-gray-400">
                <span className="h-px flex-1 bg-white/20" />
                {copy.responseTime}
                <span className="h-px flex-1 bg-white/20" />
              </div>
            </div>
          </div>

          <form
            id="contactForm"
            onSubmit={handleSubmit}
            className="relative rounded-[24px] border border-white/[.08] bg-dark-800/62 p-[clamp(28px,4vw,48px)] shadow-[0_28px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl"
          >
            <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-white/[.04]" aria-hidden="true" />
            <h3 className="relative z-10 mb-7 font-serif text-xl text-cream">{copy.formTitle}</h3>

            {sent ? (
              <div className="relative z-10 flex flex-col items-center justify-center gap-4 py-16 text-center">
                <i className="fa-solid fa-circle-check text-4xl text-gold" />
                <p className="font-serif text-xl text-cream">{copy.sentTitle}</p>
                <p className="text-sm text-gray-400">{copy.sentBody}</p>
              </div>
            ) : (
              <div className="relative z-10 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input type="text" placeholder={copy.placeholders.name} required className="form-input" />
                  <input type="text" placeholder={copy.placeholders.company} required className="form-input" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input type="text" placeholder={copy.placeholders.industry} className="form-input" />
                  <input type="text" placeholder={copy.placeholders.operationType} className="form-input" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input type="text" placeholder={copy.placeholders.lotSize} className="form-input" />
                  <input type="email" placeholder={copy.placeholders.email} required className="form-input" />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input type="tel" placeholder={copy.placeholders.phone} className="form-input" />
                  <select required className="form-input w-full text-gray-500">
                    <option value="" disabled>
                      {copy.placeholders.mainInterest}
                    </option>
                    {copy.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  placeholder={copy.placeholders.project}
                  rows={4}
                  className="form-input w-full resize-y"
                />
                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-2 bg-gold px-9 py-4 text-sm font-bold tracking-wide text-dark-900 transition-all hover:bg-gold-light"
                >
                  {copy.submit} <span>&rarr;</span>
                </button>
                <p className="text-center text-[.7rem] leading-relaxed text-gray-500">{copy.footnote}</p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
