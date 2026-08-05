"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getBrand } from "@/lib/brand";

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
  const { language } = useLanguage();
  const brand = getBrand(language);
  const defaultSizeClass = iconClassName
    ? ""
    : compact
      ? "w-[6rem]"
      : "w-[7.5rem]";

  return (
    <span className={`inline-flex ${className}`}>
      <Image
        src="/logos/sinfondo.png"
        alt={brand.fullName}
        width={540}
        height={535}
        priority={compact}
        sizes={compact ? "144px" : "176px"}
        className={`h-auto ${defaultSizeClass} ${iconClassName} ${wordmarkClassName}`}
      />
    </span>
  );
}
