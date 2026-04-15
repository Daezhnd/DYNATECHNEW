"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import MuxPlayer from "@/components/ui/MuxPlayer";
import type { Language } from "@/lib/i18n";

const copyByLanguage = {
  en: {
    eyebrow: "Project Films",
    title: "A closer look at the park and the broader district",
    films: [
      {
        playbackId: "x87evEmCgM01cjSDoGXbuywp5rgVzDJAco8JWFC6W5oM",
        title: "Famfe Maky Industrial English",
        videoId: "famfe-maky-industrial-english",
      },
    ],
  },
  es: {
    eyebrow: "Videos del Proyecto",
    title: "Una vista más cercana del parque y de su contexto ampliado",
    films: [
      {
        playbackId: "OPebmlm6gw7OYuoI7ui4Dn7pY7fBvCvoRPAJ02MBdQWM",
        title: "Dynatech Sur Main Film",
        videoId: "dynatech-sur-main-film",
      },
      {
        playbackId: "Sskr02a7ljN79qzTP1v4vTgcLj83nYyzWtpVzrpXLgRs",
        title: "Famfe Maky Industrial",
        videoId: "famfe-maky-industrial",
      },
      {
        playbackId: "8dX7IZ7sMiUoJRwBr7vjJBb3Gggu5beRn88AE3Nv0128",
        title: "Famfe Maky Inmobilario",
        videoId: "famfe-maky-inmobilario",
      },
    ],
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    films: {
      playbackId: string;
      title: string;
      videoId: string;
    }[];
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

        <div className={`grid gap-6 ${copy.films.length > 1 ? "xl:grid-cols-2" : "max-w-[1120px]"}`}>
          {copy.films.map((film, index) => (
            <article
              key={film.videoId}
              className={`overflow-hidden border border-white/[.06] bg-dark-900/75 ${
                copy.films.length === 3 && index === 0 ? "xl:col-span-2" : ""
              }`}
            >
              <div className="aspect-video">
                <MuxPlayer
                  playbackId={film.playbackId}
                  title={film.title}
                  videoId={film.videoId}
                  className="mux-shell h-full w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
