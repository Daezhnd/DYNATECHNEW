import type { Language } from "@/lib/i18n";

const brandByLanguage = {
  en: {
    shortName: "Dynatech South",
    fullName: "Dynatech South Industrial Park",
    descriptor: "Industrial Park",
  },
  es: {
    shortName: "Dynatech Sur",
    fullName: "Parque Industrial Dynatech Sur",
    descriptor: "Parque Industrial",
  },
} as const;

export function getBrand(language: Language) {
  return brandByLanguage[language];
}

export const parkShortName = brandByLanguage.en.shortName;
export const parkName = brandByLanguage.en.fullName;
export const parkDescriptor = brandByLanguage.en.descriptor;
export const parkLocation = "Hermosillo, Sonora, Mexico";
