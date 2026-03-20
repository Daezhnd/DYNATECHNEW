"use client";

import { ecosystemBrands } from "@/lib/siteContent";

function BrandMark({
  brand,
}: {
  brand: (typeof ecosystemBrands)[number];
}) {
  return (
    <div className="flex h-16 items-center justify-center px-8 shrink-0">
      {"src" in brand ? (
        <img
          src={brand.src}
          alt={brand.alt}
          className="max-h-9 max-w-[180px] object-contain opacity-78 [filter:grayscale(1)_brightness(0)_invert(1)]"
        />
      ) : (
        <span className="font-serif text-[clamp(1rem,1.5vw,1.35rem)] tracking-[.18em] text-cream/85 whitespace-nowrap">
          {brand.label}
        </span>
      )}
    </div>
  );
}

export default function MarqueeBrands() {
  const firstRow = ecosystemBrands.slice(0, 5);
  const secondRow = ecosystemBrands.slice(5);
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
          <p className="eyebrow mb-3">Industrial Ecosystem</p>
          <h2 className="font-serif text-[clamp(1.8rem,3.8vw,3rem)] text-cream leading-[1.05]">
            A diverse ecosystem of global and regional companies
          </h2>
        </div>
        <p className="max-w-[420px] text-sm leading-relaxed text-gray-500">
          Manufacturing, automotive supply, logistics, distribution,
          pharmaceutical and industrial services &mdash; demonstrating the
          park&apos;s flexibility to support a broad range of users.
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
