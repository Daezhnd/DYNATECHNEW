"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import MuxPlayer from "@/components/ui/MuxPlayer";
import { sectionDroneFrames } from "@/lib/droneFrames";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

const copyByLanguage = {
  en: {
    eyebrow: "Project Films",
    title: "A closer look at the park and the broader district",
    filmLabel: "Film",
    countLabel: "Four project films",
    films: [
      {
        playbackId: "OPebmlm6gw7OYuoI7ui4Dn7pY7fBvCvoRPAJ02MBdQWM",
        title: "Dynatech Sur Main Film",
        videoId: "dynatech-sur-main-film",
      },
      {
        playbackId: "x87evEmCgM01cjSDoGXbuywp5rgVzDJAco8JWFC6W5oM",
        title: "Famfe Maky Industrial — English",
        videoId: "famfe-maky-industrial-english",
      },
      {
        playbackId: "Sskr02a7ljN79qzTP1v4vTgcLj83nYyzWtpVzrpXLgRs",
        title: "Famfe Maky Industrial — Spanish",
        videoId: "famfe-maky-industrial-spanish",
      },
      {
        playbackId: "8dX7IZ7sMiUoJRwBr7vjJBb3Gggu5beRn88AE3Nv0128",
        title: "Famfe Maky Real Estate",
        videoId: "famfe-maky-inmobiliario",
      },
    ],
  },
  es: {
    eyebrow: "Videos del Proyecto",
    title: "Una vista más cercana del parque y de su contexto ampliado",
    filmLabel: "Pieza audiovisual",
    countLabel: "Cuatro videos del proyecto",
    films: [
      {
        playbackId: "OPebmlm6gw7OYuoI7ui4Dn7pY7fBvCvoRPAJ02MBdQWM",
        title: "Video principal de Dynatech Sur",
        videoId: "dynatech-sur-main-film",
      },
      {
        playbackId: "Sskr02a7ljN79qzTP1v4vTgcLj83nYyzWtpVzrpXLgRs",
        title: "Famfe Maky Industrial",
        videoId: "famfe-maky-industrial",
      },
      {
        playbackId: "8dX7IZ7sMiUoJRwBr7vjJBb3Gggu5beRn88AE3Nv0128",
        title: "Famfe Maky Inmobiliario",
        videoId: "famfe-maky-inmobiliario",
      },
      {
        playbackId: "x87evEmCgM01cjSDoGXbuywp5rgVzDJAco8JWFC6W5oM",
        title: "Famfe Maky Industrial — versión en inglés",
        videoId: "famfe-maky-industrial-english",
      },
    ],
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    filmLabel: string;
    countLabel: string;
    films: {
      playbackId: string;
      title: string;
      videoId: string;
    }[];
  }
>;

const FILM_POSTERS: Record<string, string> = {
  "dynatech-sur-main-film": sectionDroneFrames.hero,
  "famfe-maky-industrial-english": sectionDroneFrames.masterPlan,
  "famfe-maky-industrial-spanish": sectionDroneFrames.infrastructure,
  "famfe-maky-industrial": sectionDroneFrames.infrastructure,
  "famfe-maky-inmobiliario": sectionDroneFrames.vision,
};

export default function ProjectFilms() {
  const sectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const copy = copyByLanguage[language];

  useEffect(() => {
    const ctx = gsap.context(() => {
      sectionRef.current?.querySelectorAll<HTMLElement>(".film-sequence").forEach(
        (film, index) => {
          const frame = film.querySelector<HTMLElement>(".film-frame");
          const details = film.querySelector<HTMLElement>(".film-details");

          gsap.fromTo(
            frame,
            { y: 64, opacity: 0.5, clipPath: "inset(8% 0 8% 0)" },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0 0% 0)",
              duration: 1.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: film,
                start: "top 82%",
                once: true,
              },
            }
          );

          gsap.fromTo(
            details,
            { x: index % 2 === 0 ? -36 : 36, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: film,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      id="films"
      ref={sectionRef}
      className="section-shell section-fade-top section-fade-bottom relative overflow-hidden bg-dark-800 py-[clamp(90px,12vw,150px)]"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as CSSProperties}
    >
      <div className="orb orb-blue right-[-6%] top-[12%] h-[420px] w-[420px] opacity-25" />
      <div className="orb orb-gold bottom-[-8%] left-[-10%] h-[460px] w-[460px] opacity-20" />

      <div className="mx-auto max-w-[1600px] px-6 lg:px-[7vw]">
        <div className="mb-[clamp(70px,10vw,140px)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(2rem,4.4vw,3.8rem)] leading-[1.08] text-cream">
            {copy.title}
          </h2>
          </div>
          <p className="border-l border-gold/45 pl-5 text-[.68rem] font-semibold uppercase tracking-[.2em] text-gold/75">
            {copy.countLabel}
          </p>
        </div>

        <div className="space-y-[clamp(100px,15vw,220px)]">
          {copy.films.map((film, index) => (
            <article
              key={film.videoId}
              className="film-sequence grid items-end gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`film-details lg:col-span-3 lg:pb-8 ${
                  index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="text-[.65rem] font-semibold uppercase tracking-[.24em] text-gold/70">
                  {copy.filmLabel} {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-serif text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.05] text-cream">
                  {film.title}
                </h3>
                <div className="mt-7 h-px w-16 bg-gold/50" />
              </div>

              <div
                className={`film-frame relative aspect-video overflow-hidden lg:col-span-9 ${
                  index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Image
                  src={FILM_POSTERS[film.videoId] ?? sectionDroneFrames.hero}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 72vw, 100vw"
                  className="object-cover"
                />
                <MuxPlayer
                  playbackId={film.playbackId}
                  title={film.title}
                  videoId={film.videoId}
                  poster={FILM_POSTERS[film.videoId] ?? sectionDroneFrames.hero}
                  className="mux-shell relative z-[1] h-full w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
