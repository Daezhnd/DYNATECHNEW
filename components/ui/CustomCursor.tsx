"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      window.innerWidth <= 768 ||
      "ontouchstart" in window ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const dot  = dotRef.current!;
    const ring = ringRef.current!;
    dot.style.display  = "block";
    ring.style.display = "block";

    let mx = -100, my = -100, dx = -100, dy = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(dot, { x: mx - 3, y: my - 3, duration: 0.1, ease: "power2.out" });
    };
    window.addEventListener("mousemove", onMove);

    const updateRing = () => {
      dx += (mx - dx) * 0.12;
      dy += (my - dy) * 0.12;
      gsap.set(ring, { x: dx - 20, y: dy - 20 });
    };
    gsap.ticker.add(updateRing);

    const hoverEls = "a, button, input, textarea, select, .lot-card, .magnetic";
    const enterCb = () => ring.classList.add("hovering");
    const leaveCb = () => ring.classList.remove("hovering");
    document.querySelectorAll(hoverEls).forEach((el) => {
      el.addEventListener("mouseenter", enterCb);
      el.addEventListener("mouseleave", leaveCb);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.ticker.remove(updateRing);
      document.querySelectorAll(hoverEls).forEach((el) => {
        el.removeEventListener("mouseenter", enterCb);
        el.removeEventListener("mouseleave", leaveCb);
      });
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-gold pointer-events-none z-[9999] hidden"
        style={{ transform: "translate(-100px, -100px)" }}
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-[40px] h-[40px] rounded-full border border-gold/40 pointer-events-none z-[9998] hidden transition-[width,height,border-color] duration-300 [&.hovering]:w-[56px] [&.hovering]:h-[56px] [&.hovering]:border-gold [&.hovering]:!-ml-[8px] [&.hovering]:!-mt-[8px]"
        style={{ transform: "translate(-100px, -100px)" }}
      />
    </>
  );
}
