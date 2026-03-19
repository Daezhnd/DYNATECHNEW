import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";

export const metadata: Metadata = {
  title: "Dynatech Sur Industrial Park — Hermosillo, Sonora",
  description:
    "World-class industrial infrastructure designed for global manufacturing, automotive suppliers and logistics operations in Northern Mexico.",
  keywords: ["industrial park", "Hermosillo", "Sonora", "Mexico", "automotive", "manufacturing"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&family=DM+Serif+Display:ital,wght@0,400;1,400&display=swap"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body className="bg-dark-900 text-gray-400 font-sans antialiased overflow-x-hidden">
        <div className="noise" aria-hidden="true" />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
