import MuxPlayer from "@/components/ui/MuxPlayer";
import type { CSSProperties } from "react";

export default function ProjectFilms() {
  return (
    <section
      id="films"
      className="relative overflow-hidden bg-dark-800 py-[clamp(90px,12vw,150px)] section-shell section-fade-top section-fade-bottom"
      style={{ "--fade-from": "#0e1219", "--fade-to": "#0e1219" } as CSSProperties}
    >
      <div className="orb orb-blue w-[420px] h-[420px] top-[12%] right-[-6%] opacity-25" />
      <div className="orb orb-gold w-[460px] h-[460px] bottom-[-8%] left-[-10%] opacity-20" />

      <div className="px-6 lg:px-[7vw]">
        <div className="max-w-[720px] mb-14">
          <p className="eyebrow">Project Films</p>
          <h2 className="font-serif text-[clamp(2rem,4.4vw,3.8rem)] text-cream leading-[1.08]">
            A closer look at the park and the broader district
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
                <p className="text-[.65rem] tracking-[.2em] uppercase text-gold mb-3">
                  Industrial Film
                </p>
                <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] text-cream leading-[1.08]">
                  Existing industrial footprint and operating ecosystem
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-400">
                Use this piece as the main overview film for prospects evaluating
                manufacturing, supply chain or logistics operations inside the
                Dynatech Sur environment.
              </p>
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
              <p className="text-[.65rem] tracking-[.2em] uppercase text-gold mb-3">
                District Context
              </p>
              <h3 className="font-serif text-[clamp(1.35rem,2.3vw,2rem)] text-cream leading-[1.08] mb-4">
                Master-planned surroundings beyond the industrial lots
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                This second film works best as support for the master plan
                narrative, showing the broader development context and the scale
                behind the long-term vision.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
