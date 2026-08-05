"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Image from "next/image";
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
    eyebrow: "Contact",
    titleLead: "Start an",
    titleAccent: "Industrial & Logistics Inquiry",
    body:
      "Share your project scope, operation type and land requirement. Our team can follow up with available land, documentation and next steps for industrial or logistics users.",
    responseTime: "Commercial follow-up",
    formTitle: "Request Information",
    sentTitle: "Request Sent",
    sentBody: "Our team will be in touch shortly.",
    sending: "Sending…",
    errorTitle: "Request not sent",
    errorBody: "The contact channel is temporarily unavailable. Please try again later.",
    labels: {
      name: "Name",
      company: "Company",
      industry: "Industry",
      operationType: "Operation type",
      lotSize: "Lot size required",
      email: "Email",
      phone: "Phone",
      message: "Message",
    },
    submit: "Send Request",
    footnote:
      "Use this form to request land availability, technical documentation or a guided commercial follow-up.",
  },
  es: {
    eyebrow: "Contacto",
    titleLead: "Inicia una",
    titleAccent: "Consulta Industrial y Logística",
    body:
      "Comparte el alcance de tu proyecto, el tipo de operación y la superficie requerida. Nuestro equipo puede dar seguimiento con tierra disponible, documentación y siguientes pasos para usuarios industriales o logísticos.",
    responseTime: "Seguimiento comercial",
    formTitle: "Solicitar información",
    sentTitle: "Solicitud enviada",
    sentBody: "Nuestro equipo se pondrá en contacto contigo pronto.",
    sending: "Enviando…",
    errorTitle: "No se envió la solicitud",
    errorBody: "El canal de contacto no está disponible temporalmente. Intenta nuevamente más tarde.",
    labels: {
      name: "Nombre",
      company: "Empresa",
      industry: "Industria",
      operationType: "Tipo de operación",
      lotSize: "Superficie requerida",
      email: "Correo electrónico",
      phone: "Teléfono",
      message: "Mensaje",
    },
    submit: "Enviar solicitud",
    footnote:
      "Usa este formulario para solicitar tierra disponible, documentación técnica o seguimiento comercial guiado.",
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
    sending: string;
    errorTitle: string;
    errorBody: string;
    labels: {
      name: string;
      company: string;
      industry: string;
      operationType: string;
      lotSize: string;
      email: string;
      phone: string;
      message: string;
    };
    submit: string;
    footnote: string;
  }
>;

const inputClass =
  "mt-3 w-full border-0 bg-transparent px-0 py-0 text-sm text-cream placeholder:text-gray-500 focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const contactHighlights = getContactHighlights(language);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (!response.ok) throw new Error("Contact request failed");

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgLayerRef.current, {
        y: -48,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".contact-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
          },
        }
      );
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
      <div ref={bgLayerRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="relative h-[112%] w-full">
          <Image
            src={sectionDroneFrames.contact}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.08]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-800/94 via-dark-800/84 to-dark-900/96" />
      </div>

      <div className="absolute left-0 right-0 top-0">
        <GlowSeparator />
      </div>
      <div className="absolute bottom-0 left-0 right-0">
        <GlowSeparator />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 py-[clamp(110px,16vw,220px)] lg:px-[7vw]">
        <div className="max-w-[720px]">
          <p className="contact-reveal eyebrow mb-5">{copy.eyebrow}</p>
          <h2 className="contact-reveal font-serif text-[clamp(2.3rem,4.3vw,4.3rem)] leading-[1.04] text-cream">
            {copy.titleLead} <em className="italic text-gold">{copy.titleAccent}</em>
          </h2>
          <p className="contact-reveal mt-6 max-w-[640px] text-base leading-relaxed text-gray-300">
            {copy.body}
          </p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="contact-reveal">
            <div className="border-t border-gold/35">
              {contactHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-6 border-b border-white/[.08] py-5"
                >
                  <span className="text-[0.68rem] uppercase tracking-[0.24em] text-gray-500">
                    {item.label}
                  </span>
                  <span className="max-w-[250px] text-right text-sm leading-relaxed text-cream">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.26em] text-gray-500">
              <span className="h-px w-14 bg-gold/40" />
              {copy.responseTime}
            </div>

            <p className="mt-6 max-w-[420px] text-sm leading-relaxed text-gray-400">
              {copy.footnote}
            </p>
          </div>

          <div className="contact-reveal">
            <div className="mb-8 flex items-end justify-between gap-6 border-b border-white/[.08] pb-4">
              <h3 className="font-serif text-[1.35rem] text-cream">{copy.formTitle}</h3>
              <span className="text-[0.68rem] uppercase tracking-[0.24em] text-gold/70">
                {copy.responseTime}
              </span>
            </div>

            {status === "sent" ? (
              <div className="border-t border-gold/35 py-10">
                <p className="font-serif text-2xl text-cream">{copy.sentTitle}</p>
                <p className="mt-3 text-sm text-gray-400">{copy.sentBody}</p>
              </div>
            ) : (
              <form id="contactForm" onSubmit={handleSubmit} className="grid gap-6">
                {status === "error" && (
                  <div role="alert" className="border-l-2 border-gold bg-dark-900/70 px-4 py-3">
                    <strong className="block text-sm text-cream">{copy.errorTitle}</strong>
                    <span className="mt-1 block text-xs leading-relaxed text-gray-300">{copy.errorBody}</span>
                  </div>
                )}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-6 md:grid-cols-2">
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.name}
                    <input
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-label={copy.labels.name}
                      placeholder={copy.labels.name}
                      className={inputClass}
                    />
                  </label>
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.company}
                    <input
                      name="company"
                      type="text"
                      required
                      autoComplete="organization"
                      aria-label={copy.labels.company}
                      placeholder={copy.labels.company}
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.industry}
                    <input
                      name="industry"
                      type="text"
                      aria-label={copy.labels.industry}
                      placeholder={copy.labels.industry}
                      className={inputClass}
                    />
                  </label>
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.operationType}
                    <input
                      name="operationType"
                      type="text"
                      aria-label={copy.labels.operationType}
                      placeholder={copy.labels.operationType}
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.lotSize}
                    <input
                      name="lotSize"
                      type="text"
                      aria-label={copy.labels.lotSize}
                      placeholder={copy.labels.lotSize}
                      className={inputClass}
                    />
                  </label>
                  <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                    {copy.labels.email}
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-label={copy.labels.email}
                      placeholder={copy.labels.email}
                      className={inputClass}
                    />
                  </label>
                </div>

                <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                  {copy.labels.phone}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    aria-label={copy.labels.phone}
                    placeholder={copy.labels.phone}
                    className={inputClass}
                  />
                </label>

                <label className="border-b border-white/[.12] pb-3 text-[0.68rem] uppercase tracking-[0.22em] text-gray-500">
                  {copy.labels.message}
                  <textarea
                    name="message"
                    rows={4}
                    aria-label={copy.labels.message}
                    placeholder={copy.labels.message}
                    className={`${inputClass} resize-y`}
                  />
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex cursor-pointer items-center gap-3 bg-gold px-8 py-3 text-sm font-semibold tracking-[0.14em] text-dark-900 transition-colors hover:bg-gold-light disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === "sending" ? copy.sending : copy.submit}
                    <span>&rarr;</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
