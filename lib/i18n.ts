export const languages = ["en", "es"] as const;

export type Language = (typeof languages)[number];

export const defaultLanguage: Language = "en";

export function isLanguage(value: string | null | undefined): value is Language {
  return value === "en" || value === "es";
}
