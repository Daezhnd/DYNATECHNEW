"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type HorizontalRailProps = {
  children: ReactNode;
  label: string;
  hint: string;
  trackClassName?: string;
};

const DESKTOP_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export default function HorizontalRail({
  children,
  label,
  hint,
  trackClassName = "",
}: HorizontalRailProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return;

    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    let animationFrame = 0;
    let disposed = false;
    let scrollDistance = 1;
    let horizontalDistance = 0;

    const render = () => {
      animationFrame = 0;
      if (!mediaQuery.matches) return;

      const railStart = rail.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY - railStart) / scrollDistance)
      );

      track.style.transform = `translate3d(${-horizontalDistance * progress}px, 0, 0)`;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const scheduleRender = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(render);
    };

    const measure = () => {
      if (disposed) return;

      if (!mediaQuery.matches) {
        rail.dataset.horizontalEnabled = "false";
        rail.style.height = "";
        track.style.transform = "";
        if (progressRef.current) progressRef.current.style.transform = "";
        return;
      }

      rail.dataset.horizontalEnabled = "true";
      horizontalDistance = Math.max(0, track.scrollWidth - window.innerWidth);
      scrollDistance = Math.max(horizontalDistance, window.innerWidth * 0.75);
      rail.style.height = `${window.innerHeight + scrollDistance}px`;
      render();
    };

    const handleMediaChange = () => {
      window.requestAnimationFrame(measure);
    };
    const resizeObserver = new ResizeObserver(measure);

    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    mediaQuery.addEventListener("change", handleMediaChange);
    resizeObserver.observe(track);
    window.requestAnimationFrame(measure);
    void document.fonts.ready.then(measure);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", measure);
      mediaQuery.removeEventListener("change", handleMediaChange);
      resizeObserver.disconnect();
      rail.style.height = "";
      track.style.transform = "";
    };
  }, []);

  return (
    <div ref={railRef} className="horizontal-rail" data-horizontal-enabled="false">
      <div className="horizontal-rail-viewport">
        <div
          ref={trackRef}
          className={`horizontal-rail-track ${trackClassName}`}
          role="group"
          aria-label={label}
        >
          {children}
        </div>

        <div className="horizontal-rail-progress" aria-hidden="true">
          <span className="horizontal-rail-hint">{hint}</span>
          <span className="horizontal-rail-line">
            <span ref={progressRef} className="horizontal-rail-line-fill" />
          </span>
        </div>
      </div>
    </div>
  );
}
