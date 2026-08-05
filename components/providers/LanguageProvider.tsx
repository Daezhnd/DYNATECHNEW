"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { defaultLanguage, isLanguage, type Language } from "@/lib/i18n";

const STORAGE_KEY = "dynatech-language";

type LanguageContextValue = {
  language: Language;
  setLanguage: (nextLanguage: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);
  const hasMountedRef = useRef(false);
  const pendingHashAnchorRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      let storedLanguage: string | null = null;
      try {
        storedLanguage = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        // Continue with the default language when storage is blocked.
      }
      const resolvedLanguage = isLanguage(storedLanguage)
        ? storedLanguage
        : defaultLanguage;

      document.documentElement.lang = resolvedLanguage;
      if (resolvedLanguage !== defaultLanguage) {
        startTransition(() => {
          setLanguageState(resolvedLanguage);
        });
      }
      return;
    }

    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Language switching remains functional for the current page session.
    }

    let refreshFrame = 0;
    let settleFrame = 0;

    refreshFrame = window.requestAnimationFrame(() => {
      settleFrame = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();

        const anchorId = pendingHashAnchorRef.current;
        pendingHashAnchorRef.current = null;

        if (!anchorId) return;

        const target = document.getElementById(anchorId);
        if (!target) return;

        const scrollMargin = Number.parseFloat(
          window.getComputedStyle(target).scrollMarginTop
        );
        const desiredTop = Number.isFinite(scrollMargin) ? scrollMargin : 0;
        const drift = target.getBoundingClientRect().top - desiredTop;

        if (Math.abs(drift) > 1) {
          window.scrollBy({ top: drift, behavior: "auto" });
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      window.cancelAnimationFrame(settleFrame);
    };
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage(nextLanguage) {
      const hash = window.location.hash.slice(1);
      const anchorId = hash ? decodeURIComponent(hash) : "";
      const target = anchorId ? document.getElementById(anchorId) : null;

      if (target) {
        const scrollMargin = Number.parseFloat(
          window.getComputedStyle(target).scrollMarginTop
        );
        const desiredTop = Number.isFinite(scrollMargin) ? scrollMargin : 0;
        const distanceFromAnchor = Math.abs(
          target.getBoundingClientRect().top - desiredTop
        );

        pendingHashAnchorRef.current =
          distanceFromAnchor <= 160 ? anchorId : null;
      } else {
        pendingHashAnchorRef.current = null;
      }

      startTransition(() => {
        setLanguageState(nextLanguage);
      });
    },
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return context;
}
