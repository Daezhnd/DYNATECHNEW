"use client";

import Image from "next/image";
import { parkName } from "@/lib/brand";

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
        alt={parkName}
        width={540}
        height={535}
        priority={compact}
        sizes={compact ? "112px" : "160px"}
        className={`h-auto ${compact ? "w-[5.25rem]" : "w-[7rem]"} ${iconClassName} ${wordmarkClassName}`}
      />
    </span>
  );
}
