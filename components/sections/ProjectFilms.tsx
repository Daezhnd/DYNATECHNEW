"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import MuxPlayer from "@/components/ui/MuxPlayer";
import type { Language } from "@/lib/i18n";

const copyByLanguage = {
  en: {
    eyebrow: "Project Films",
    title: "A closer look at the park and the broader district",
    primaryTag: "Industrial Film",
    primaryTitle: "Existing industrial footprint and operating ecosystem",
    primaryBody:
      "Use this piece as the main overview film for prospects evaluating manufacturing, supply chain or logistics operations inside the Dynatech South environment.",
    secondaryTag: "District Context",
    secondaryTitle: "Master-planned surroundings beyond the industrial lots",
    secondaryBody:
      "This second film works best as support for the master plan narrative, showing the broader development context and the scale behind the long-term vision.",
  },
  es: {
    eyebrow: "Videos del Proyecto",
    title: "Una vista más cercana del parque y de su contexto ampliado",
    primaryTag: "Video Industrial",
    primaryTitle: "Huella industrial existente y ecosistema en operación",
    primaryBody:
      "Usa esta pieza como video principal para prospectos que evalúan operaciones de manufactura, cadena de suministro o logística dentro del entorno Dynatech Sur.",
    secondaryTag: "Contexto del Distrito",
    secondaryTitle: "Entorno planeado más allá de los lotes industriales",
    secondaryBody:
      "Este segundo video funciona mejor como apoyo a la narrativa del plan maestro, mostrando el contexto más amplio del desarrollo y la escala detrás de la visión de largo plazo.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    primaryTag: string;
    primaryTitle: string;
    primaryBody: string;
    secondaryTag: string;
    secondaryTitle: string;
    secondaryBody: string;
  }
>;

export default function ProjectFilms() {
  const { language } = useLanguage();
  const copy = copyByLanguage[language];

  return (
    <section
      id="films"
      className="section-shell section-fade-top section-fade-bottom relative overflow-hidden bg-dark-800 py-[clamp(90px,12vw,150px)]"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as CSSProperties}
    >
      <div className="orb orb-blue right-[-6%] top-[12%] h-[420px] w-[420px] opacity-25" />
      <div className="orb orb-gold bottom-[-8%] left-[-10%] h-[460px] w-[460px] opacity-20" />

      <div className="px-6 lg:px-[7vw]">
        <div className="mb-14 max-w-[720px]">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.08] text-cream">
            {copy.title}
          </h2>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.35fr_.9fr]">
          <article className="overflow-hidden border border-white/[.06] bg-dark-900/75">
            <div className="aspect-video">
              <MuxPlayer
                playbackId="Sskr02a7ljN79qzTP1v4vTgcLj83nYyzWtpVzrpXLgRs"
                title="Famfe Maky Industrial"
                videoId="famfe-maky-industrial"
                className="mux-shell h-full w-full"
              />
            </div>
            <div className="grid gap-5 border-t border-white/[.06] px-6 py-7 lg:grid-cols-[1fr_1.1fr] lg:px-8">
              <div>
                <p className="mb-3 text-[.65rem] uppercase tracking-[.2em] text-gold">
                  {copy.primaryTag}
                </p>
                <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-[1.08] text-cream">
                  {copy.primaryTitle}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">{copy.primaryBody}</p>
            </div>
          </article>

          <article className="overflow-hidden border border-white/[.06] bg-white/[.02] backdrop-blur-sm">
            <div className="aspect-video">
              <MuxPlayer
                playbackId="8dX7IZ7sMiUoJRwBr7vjJBb3Gggu5beRn88AE3Nv0128"
                title="Famfe Maky Inmobilario"
                videoId="famfe-maky-inmobilario"
                className="mux-shell h-full w-full"
              />
            </div>
            <div className="border-t border-white/[.06] px-6 py-7">
              <p className="mb-3 text-[.65rem] uppercase tracking-[.2em] text-gold">
                {copy.secondaryTag}
              </p>
              <h3 className="mb-4 font-serif text-[clamp(1.35rem,2.3vw,2rem)] leading-[1.08] text-cream">
                {copy.secondaryTitle}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{copy.secondaryBody}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
