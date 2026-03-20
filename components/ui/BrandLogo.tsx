"use client";

import Image from "next/image";

type BrandLogoProps = {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
  compact?: boolean;
};

export default function BrandLogo({
  className = "",
  iconClassName = "",
  wordmarkClassName = "",
  compact = false,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src="/logos/sinfondo.png"
        alt="Dynatech Industrial Parks"
        width={540}
        height={535}
        priority={compact}
        sizes={compact ? "90px" : "130px"}
        className={`h-auto ${compact ? "w-[4.5rem]" : "w-[6.25rem]"} ${iconClassName} ${wordmarkClassName}`}
      />
    </span>
  );
}
