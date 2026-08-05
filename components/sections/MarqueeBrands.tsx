"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ecosystemBrands } from "@/lib/siteContent";
import type { Language } from "@/lib/i18n";

const copyByLanguage = {
  en: {
    eyebrow: "Industrial Ecosystem",
    title: "A diverse ecosystem of global and regional companies",
    body:
      "Dynatech Sur hosts a diverse ecosystem of global and regional companies in manufacturing, automotive supply, logistics, distribution and industrial services.",
    message:
      "This ecosystem demonstrates the park's flexibility and ability to support a broad range of industrial and logistics users.",
  },
  es: {
    eyebrow: "Ecosistema empresarial",
    title: "Un ecosistema diverso de empresas globales y regionales",
    body:
      "Dynatech Sur alberga un ecosistema diverso de empresas globales y regionales en manufactura, proveeduría automotriz, logística, distribución y servicios industriales.",
    message:
      "Este ecosistema demuestra la flexibilidad del parque y su capacidad para soportar una amplia gama de usuarios industriales y logísticos.",
  },
} as const satisfies Record<
  Language,
  {
    eyebrow: string;
    title: string;
    body: string;
    message: string;
  }
>;

function BrandMark({
  brand,
}: {
  brand: (typeof ecosystemBrands)[number];
}) {
  return (
    <div className="flex h-16 items-center justify-center px-8 shrink-0">
      {"src" in brand ? (
        <div className="relative h-9 w-[180px]">
          <Image
            src={brand.src}
            alt={brand.alt}
            fill
            sizes="180px"
            className="object-contain opacity-78 [filter:grayscale(1)_brightness(0)_invert(1)]"
          />
        </div>
      ) : (
        <span className="font-serif text-[clamp(1rem,1.5vw,1.35rem)] tracking-[.18em] text-cream/85 whitespace-nowrap">
          {brand.label}
        </span>
      )}
    </div>
  );
}

export default function MarqueeBrands() {
  const { language } = useLanguage();
  const copy = copyByLanguage[language];
  const midpoint = Math.ceil(ecosystemBrands.length / 2);
  const firstRow = ecosystemBrands.slice(0, midpoint);
  const secondRow = ecosystemBrands.slice(midpoint);
  const rowOne = [...firstRow, ...firstRow];
  const rowTwo = [...secondRow, ...secondRow];

  return (
    <section
      id="ecosystem"
      className="relative overflow-hidden py-[clamp(72px,10vw,110px)] border-y border-white/[.04] section-shell"
    >
      <div className="glow-separator absolute top-0 left-0 right-0" />
      <div className="glow-separator absolute bottom-0 left-0 right-0" />

      <div className="px-6 lg:px-[7vw] mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[520px]">
          <p className="eyebrow mb-3">{copy.eyebrow}</p>
          <h2 className="font-serif text-[clamp(1.8rem,3.8vw,3rem)] text-cream leading-[1.05]">
            {copy.title}
          </h2>
        </div>
        <p className="max-w-[420px] text-sm leading-relaxed text-gray-500">
          {copy.body}
        </p>
      </div>

      <div className="px-6 lg:px-[7vw] mb-8">
        <p className="max-w-[720px] text-sm leading-relaxed text-gray-400">
          {copy.message}
        </p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-dark-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-dark-900 to-transparent" />

        <div className="border-t border-b border-white/[.05] bg-white/[.015]">
          <div className="overflow-hidden">
            <div className="marquee-logo-left flex min-w-max items-center py-5">
              {rowOne.map((brand, index) => (
                <BrandMark key={`${brand.name}-top-${index}`} brand={brand} />
              ))}
            </div>
          </div>
          <div className="overflow-hidden border-t border-white/[.05]">
            <div className="marquee-logo-right flex min-w-max items-center py-5">
              {rowTwo.map((brand, index) => (
                <BrandMark key={`${brand.name}-bottom-${index}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
