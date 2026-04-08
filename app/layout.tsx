import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { parkName } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${parkName} — Hermosillo, Sonora`,
  description:
    `${parkName} offers industrial and logistics land in Hermosillo with operating infrastructure, market connectivity and long-term growth capacity.`,
  keywords: ["industrial park", "Hermosillo", "Sonora", "Mexico", "manufacturing", "logistics", "intermodal"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://cdn.jsdelivr.net/npm/@mux/mux-player"
          strategy="beforeInteractive"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&family=DM+Serif+Display:ital,wght@0,400;1,400&display=swap"
        />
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
