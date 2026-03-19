"use client";

import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* All pinned ScrollTriggers should recalculate on refresh */
ScrollTrigger.defaults({ invalidateOnRefresh: true });

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  /* Smooth anchor click handler — delegated so it works for dynamically rendered links */
  const handleAnchorClick = useCallback((e: MouseEvent) => {
    const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    lenisRef.current?.scrollTo(target as HTMLElement, { offset: -80 });
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Critical: Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // Delegated anchor click handler
    document.addEventListener("click", handleAnchorClick);

    /*
     * CRITICAL: After all child component effects have created their ScrollTriggers,
     * sort them by DOM position and recalculate pin spacers.
     *
     * We use a 200ms timeout to ensure all React effects + layout is settled,
     * then a second refresh after the preloader finishes (~3s) since
     * the preloader can affect when images load and layout stabilizes.
     */
    const t1 = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 200);

    // Second refresh after preloader animation completes (~2.7s total)
    const t2 = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [handleAnchorClick]);

  return <>{children}</>;
}
