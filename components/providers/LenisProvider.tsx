"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Scroll-driven reveals should recalculate after responsive layout changes. */
ScrollTrigger.defaults({ invalidateOnRefresh: true });

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let anchorCorrectionTimer = 0;
    let anchorCancelController: AbortController | null = null;
    let disposed = false;

    const cancelAnchorCorrection = () => {
      window.clearTimeout(anchorCorrectionTimer);
      anchorCancelController?.abort();
      anchorCancelController = null;
    };

    /* Delegated so dynamically rendered links share one stable anchor behavior. */
    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      const hash = anchor?.hash;
      if (!anchor || !hash || hash === "#") return;

      let targetId: string;
      try {
        targetId = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      cancelAnchorCorrection();

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });

      /*
       * Fonts and responsive media can settle while a long smooth scroll is in
       * flight. Correct only the resulting drift, and cancel if the user takes
       * over scrolling so the page never pulls them back unexpectedly.
       */
      anchorCancelController = new AbortController();
      const cancelOptions = {
        once: true,
        passive: true,
        signal: anchorCancelController.signal,
      } as const;
      window.addEventListener("wheel", cancelAnchorCorrection, cancelOptions);
      window.addEventListener("touchstart", cancelAnchorCorrection, cancelOptions);
      window.addEventListener("pointerdown", cancelAnchorCorrection, cancelOptions);

      anchorCorrectionTimer = window.setTimeout(() => {
        anchorCancelController?.abort();
        anchorCancelController = null;
        if (window.location.hash !== hash) return;

        const scrollMargin = Number.parseFloat(
          window.getComputedStyle(target).scrollMarginTop
        ) || 0;
        const drift = target.getBoundingClientRect().top - scrollMargin;
        if (Math.abs(drift) > 2) {
          window.scrollBy({ top: drift, behavior: "auto" });
        }
      }, reduceMotion ? 0 : 1000);
    };

    document.addEventListener("click", handleAnchorClick);

    const refreshScrollTriggers = () => {
      if (disposed) return;
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };

    let innerFrame = 0;
    const outerFrame = window.requestAnimationFrame(() => {
      innerFrame = window.requestAnimationFrame(refreshScrollTriggers);
    });

    if (document.readyState === "complete") {
      refreshScrollTriggers();
    } else {
      window.addEventListener("load", refreshScrollTriggers, { once: true });
    }
    void document.fonts.ready.then(refreshScrollTriggers);

    return () => {
      disposed = true;
      cancelAnchorCorrection();
      window.cancelAnimationFrame(outerFrame);
      window.cancelAnimationFrame(innerFrame);
      window.removeEventListener("load", refreshScrollTriggers);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return <>{children}</>;
}
