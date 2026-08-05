import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { parkName } from "@/lib/brand";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${parkName} — Hermosillo, Sonora`,
  description:
    `${parkName} offers industrial and logistics land in Hermosillo with operating infrastructure, market connectivity and long-term growth capacity.`,
  keywords: ["industrial park", "Hermosillo", "Sonora", "Mexico", "manufacturing", "logistics", "intermodal"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="bg-dark-900 text-gray-400 font-sans antialiased overflow-x-hidden">
        <div className="noise" aria-hidden="true" />
        <LanguageProvider>
          <LenisProvider>{children}</LenisProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
