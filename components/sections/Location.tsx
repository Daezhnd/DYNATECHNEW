"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─── Real coordinates (verified) ─── */
const DYNATECH   = [-110.915, 29.000] as [number, number];
const FORD_PLANT = [-110.917, 29.008] as [number, number];

/* ─── Camera keyframes for scroll-driven animation ─── */
const CAM_START = { center: [-110.955, 29.060] as [number, number], zoom: 10.2,  pitch: 0,  bearing: 0 };
const CAM_END   = { center: [-110.914, 29.003] as [number, number], zoom: 13.8, pitch: 50, bearing: -15 };

/* ─── Reference points ─── */
const REFERENCE_POINTS = [
  { coords: [-110.955, 29.070] as [number, number], label: "Blvd. Periférico",     icon: "road" },
  { coords: [-110.975, 29.095] as [number, number], label: "Carretera Federal 15", icon: "highway" },
  { coords: [-110.990, 29.130] as [number, number], label: "→ Nogales / US Border", icon: "arrow" },
  { coords: [-110.940, 28.960] as [number, number], label: "→ Guaymas / Port",      icon: "arrow" },
  { coords: [-110.950, 29.100] as [number, number], label: "Hermosillo Centro",     icon: "city" },
];

/* ─── Legend ─── */
const LEGEND = [
  { color: "#c9a84c", label: "Dynatech Sur",         shape: "pin" },
  { color: "#ffffff", label: "Ford Hermosillo Plant", shape: "pin" },
  { color: "rgba(201,168,76,0.25)", label: "Industrial Zone", shape: "area" },
  { color: "#64748b", label: "Reference Points",      shape: "dot" },
];

/* Linear interpolation helper */
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

export default function Location() {
  const sectionRef  = useRef<HTMLElement>(null);
  const mapWrapRef  = useRef<HTMLDivElement>(null);   // This gets pinned
  const mapRef      = useRef<HTMLDivElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const legendRef   = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);
  const mapInst     = useRef<unknown>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Header reveal ── */
      gsap.fromTo(headRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 85%" } }
      );

      /* ── Legend fade in ── */
      gsap.fromTo(legendRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: mapWrapRef.current, start: "top 50%" } }
      );

      /* ── Location callouts — initial hidden state (animated via map pin onUpdate) ── */
      gsap.set(".loc-callout", { y: 25, opacity: 0 });
    });

    // Dynamic import MapLibre (avoid SSR)
    let destroyed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let scrollTriggerInstance: any = null;

    import("maplibre-gl").then((ml) => {
      if (destroyed || !mapRef.current || mapInst.current) return;

      const map = new ml.default.Map({
        container: mapRef.current,
        style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
        center: CAM_START.center,
        zoom: CAM_START.zoom,
        pitch: CAM_START.pitch,
        bearing: CAM_START.bearing,
        attributionControl: false,
        interactive: true,
      });

      mapInst.current = map;
      map.addControl(new ml.default.NavigationControl({ showCompass: false }), "top-right");

      // Store marker elements for animation
      let dtEl: HTMLDivElement | null = null;
      let fordEl: HTMLDivElement | null = null;
      const refEls: HTMLDivElement[] = [];
      let markersRevealed = false;
      let calloutsRevealed = false;
      let maxCamP = 0; // Camera only moves forward, never zooms back out

      map.on("load", () => {
        /* ── Industrial Zone polygon (starts invisible, fades in) ── */
        map.addSource("industrial-zone", {
          type: "geojson",
          data: {
            type: "Feature",
            properties: { name: "Dynatech Sur Industrial Park" },
            geometry: {
              type: "Polygon",
              coordinates: [[
                [-110.925, 29.012],
                [-110.905, 29.012],
                [-110.903, 28.993],
                [-110.923, 28.993],
                [-110.925, 29.012],
              ]],
            },
          },
        });

        map.addLayer({
          id: "industrial-zone-fill",
          type: "fill",
          source: "industrial-zone",
          paint: { "fill-color": "#c9a84c", "fill-opacity": 0 },
        });

        map.addLayer({
          id: "industrial-zone-border",
          type: "line",
          source: "industrial-zone",
          paint: {
            "line-color": "#c9a84c",
            "line-width": 1.5,
            "line-opacity": 0,
            "line-dasharray": [4, 3],
          },
        });

        /* ── Dynatech marker ── */
        dtEl = document.createElement("div");
        dtEl.style.cssText = "opacity:0; transform:scale(0); transition:none;";
        dtEl.innerHTML = `
          <div class="dt-marker" style="
            position:relative;
            width:56px; height:56px;
            background: #c9a84c;
            border: 3px solid #fff;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 0 0 6px rgba(201,168,76,.25), 0 6px 24px rgba(201,168,76,.5);
            cursor: pointer;
            transition: transform .2s, box-shadow .2s;
          ">
            <div style="
              position:absolute; inset:0; display:flex;
              align-items:center; justify-content:center;
              transform:rotate(45deg);
              color:#080b10; font-size:20px; font-weight:900;
            ">D</div>
            <div class="pulse-ring" style="
              position:absolute; inset:-12px;
              border: 2px solid rgba(201,168,76,.4);
              border-radius: 50%;
              animation: mapPulse 2s ease-out infinite;
            "></div>
          </div>`;

        const dtMarker = dtEl.querySelector<HTMLElement>(".dt-marker");
        dtMarker?.addEventListener("mouseover", () => {
          dtMarker.style.transform = "rotate(-45deg) scale(1.15)";
          dtMarker.style.boxShadow = "0 0 0 10px rgba(201,168,76,.3), 0 8px 32px rgba(201,168,76,.7)";
        });
        dtMarker?.addEventListener("mouseout", () => {
          dtMarker.style.transform = "rotate(-45deg)";
          dtMarker.style.boxShadow = "0 0 0 6px rgba(201,168,76,.25), 0 6px 24px rgba(201,168,76,.5)";
        });

        new ml.default.Marker({ element: dtEl, anchor: "bottom" })
          .setLngLat(DYNATECH)
          .setPopup(
            new ml.default.Popup({ offset: 30, closeOnClick: false }).setHTML(`
              <div>
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">Industrial Park</div>
                <div style="font-size:1rem; font-family:'DM Serif Display',serif; color:#f4f0ea; margin-bottom:8px;">Dynatech Sur</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">467+ ha &bull; Hermosillo, Sonora<br/>Adjacent to Ford Hermosillo Plant</div>
              </div>
            `)
          )
          .addTo(map);

        /* ── Ford marker ── */
        fordEl = document.createElement("div");
        fordEl.style.cssText = "opacity:0; transform:scale(0); transition:none;";
        fordEl.innerHTML = `
          <div class="ford-marker" style="
            width:44px; height:44px;
            background: #fff;
            border: 3px solid #c9a84c;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            box-shadow: 0 0 0 5px rgba(255,255,255,.15), 0 4px 16px rgba(0,0,0,.5);
            cursor: pointer;
            transition: transform .2s;
          ">
            <div style="
              position:absolute; inset:0; display:flex;
              align-items:center; justify-content:center;
              transform:rotate(45deg);
              color:#080b10; font-size:11px; font-weight:800; letter-spacing:-.02em;
            ">FORD</div>
          </div>`;

        const fordMarker = fordEl.querySelector<HTMLElement>(".ford-marker");
        fordMarker?.addEventListener("mouseover", () => {
          fordMarker.style.transform = "rotate(-45deg) scale(1.15)";
        });
        fordMarker?.addEventListener("mouseout", () => {
          fordMarker.style.transform = "rotate(-45deg)";
        });

        new ml.default.Marker({ element: fordEl, anchor: "bottom" })
          .setLngLat(FORD_PLANT)
          .setPopup(
            new ml.default.Popup({ offset: 28 }).setHTML(`
              <div>
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">OEM Anchor</div>
                <div style="font-size:1rem; font-family:'DM Serif Display',serif; color:#f4f0ea; margin-bottom:8px;">Ford Hermosillo Plant</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">Stamping &amp; Assembly<br/>Hermosillo, Sonora</div>
              </div>
            `)
          )
          .addTo(map);

        /* ── Reference markers (start hidden) ── */
        REFERENCE_POINTS.forEach((pt) => {
          const el = document.createElement("div");
          el.style.cssText = "cursor:default; text-align:center; opacity:0; transform:translateY(10px); transition:none;";

          if (pt.icon === "arrow") {
            el.innerHTML = `
              <div style="
                display:inline-flex; align-items:center; gap:4px;
                background: rgba(8,11,16,0.85);
                backdrop-filter: blur(6px);
                border: 1px solid rgba(255,255,255,0.08);
                padding: 4px 10px; border-radius: 3px;
              ">
                <span style="font-size:.65rem; color:#94a3b8; font-weight:500; letter-spacing:.05em; white-space:nowrap;">${pt.label}</span>
              </div>`;
          } else {
            el.innerHTML = `
              <div style="display:flex; flex-direction:column; align-items:center; gap:3px;">
                <div style="
                  width:8px; height:8px; border-radius:50%;
                  background: ${pt.icon === "city" ? "#64748b" : "#94a3b8"};
                  border: 1.5px solid rgba(255,255,255,0.2);
                  box-shadow: 0 0 6px rgba(148,163,184,0.3);
                "></div>
                <span style="
                  font-size:.6rem; color:#64748b; font-weight:500;
                  letter-spacing:.06em; white-space:nowrap;
                  text-shadow: 0 1px 3px rgba(0,0,0,0.8);
                ">${pt.label}</span>
              </div>`;
          }

          refEls.push(el);
          new ml.default.Marker({ element: el, anchor: "center" })
            .setLngLat(pt.coords)
            .addTo(map);
        });

        /* ─────────────────────────────────────────
           SCROLL-DRIVEN MAP CAMERA ANIMATION
           Only the map wrapper gets pinned — the
           header scrolls away, map stays, then
           callouts come after the pin releases.
           ───────────────────────────────────────── */
        scrollTriggerInstance = ScrollTrigger.create({
          trigger: mapWrapRef.current,
          start: "top 80px",
          end: "+=200%",
          pin: true,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;

            // Camera reaches final position at 75%, then holds steady
            // maxCamP ensures camera NEVER zooms back out
            const rawCamP = Math.min(p / 0.75, 1);
            maxCamP = Math.max(maxCamP, rawCamP);

            // Scrub camera position (only forward)
            map.jumpTo({
              center: [
                lerp(CAM_START.center[0], CAM_END.center[0], maxCamP),
                lerp(CAM_START.center[1], CAM_END.center[1], maxCamP),
              ],
              zoom:    lerp(CAM_START.zoom,    CAM_END.zoom,    maxCamP),
              pitch:   lerp(CAM_START.pitch,   CAM_END.pitch,   maxCamP),
              bearing: lerp(CAM_START.bearing, CAM_END.bearing, maxCamP),
            });

            // Fade in industrial zone polygon (starts at 35% scroll)
            const zoneProgress = Math.max(0, (p - 0.35) / 0.25);
            if (map.getLayer("industrial-zone-fill")) {
              map.setPaintProperty("industrial-zone-fill", "fill-opacity", Math.min(zoneProgress * 0.12, 0.12));
              map.setPaintProperty("industrial-zone-border", "line-opacity", Math.min(zoneProgress * 0.5, 0.5));
            }

            // Reveal markers at 50% scroll progress
            if (p > 0.50 && !markersRevealed) {
              markersRevealed = true;

              if (dtEl) {
                gsap.to(dtEl, {
                  opacity: 1, scale: 1,
                  duration: 0.6, ease: "back.out(1.7)",
                });
              }
              if (fordEl) {
                gsap.to(fordEl, {
                  opacity: 1, scale: 1,
                  duration: 0.6, ease: "back.out(1.7)",
                  delay: 0.2,
                });
              }
              refEls.forEach((el, i) => {
                gsap.to(el, {
                  opacity: 1, y: 0,
                  duration: 0.5, ease: "power3.out",
                  delay: 0.4 + i * 0.08,
                });
              });
            }

            // Reveal callouts at 35% scroll progress
            if (p > 0.35 && !calloutsRevealed) {
              calloutsRevealed = true;
              gsap.to(".loc-callout", {
                y: 0, opacity: 1,
                stagger: 0.1, duration: 0.7, ease: "power3.out",
              });
            }

            // Hide markers + callouts if scrolling back up
            if (p <= 0.40 && markersRevealed) {
              markersRevealed = false;
              calloutsRevealed = false;
              [dtEl, fordEl, ...refEls].forEach((el) => {
                if (el) gsap.set(el, { opacity: 0, scale: el === dtEl || el === fordEl ? 0 : 1, y: el === dtEl || el === fordEl ? 0 : 10 });
              });
              gsap.set(".loc-callout", { y: 25, opacity: 0 });
            }
          },
        });
      });
    });

    return () => {
      destroyed = true;
      ctx.revert();
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      if (mapInst.current) {
        (mapInst.current as { remove: () => void }).remove();
        mapInst.current = null;
      }
    };
  }, []);

  return (
    <section id="location" ref={sectionRef} className="relative bg-dark-900 section-shell">
      {/* Pulse keyframes */}
      <style>{`
        @keyframes mapPulse {
          0%   { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>

      {/* ═══ Map Wrapper — THIS gets pinned (includes header so it stays visible) ═══ */}
      <div ref={mapWrapRef} className="relative bg-dark-900">
        {/* Section Header — inside pinned wrapper */}
        <div ref={headRef} className="px-6 lg:px-[7vw] pt-6 pb-8 opacity-0">
          <p className="eyebrow">Location</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] max-w-[680px]">
              Hermosillo as a{" "}
              <em className="italic text-gold">competitive industrial</em> and logistics destination
            </h2>
            <p className="text-sm text-gray-400 max-w-[360px] leading-relaxed">
              Dynatech Sur sits within Hermosillo&apos;s industrial corridor with
              access to highways, freight infrastructure, airport connections
              and cross-border trade routes serving northern Mexico.
            </p>
          </div>
        </div>
        <div className="relative mx-6 lg:mx-[7vw] overflow-hidden">
          <div
            ref={mapRef}
            className="w-full"
            style={{ height: "clamp(360px, 60vh, 640px)" }}
          />

          {/* Legend */}
          <div
            ref={legendRef}
            className="absolute bottom-6 left-6 bg-dark-900/90 backdrop-blur-md border border-white/[.08] p-4 min-w-[200px] opacity-0"
          >
            <p className="text-[.6rem] tracking-[.2em] uppercase text-gold mb-3 font-medium">Map Legend</p>
            <ul className="space-y-2.5">
              {LEGEND.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  {item.shape === "pin" ? (
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-white/30"
                      style={{ background: item.color }}
                    />
                  ) : item.shape === "area" ? (
                    <span
                      className="w-5 h-3.5 shrink-0 border border-gold/40"
                      style={{ background: item.color }}
                    />
                  ) : (
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: item.color }}
                    />
                  )}
                  <span className="text-[.72rem] text-gray-300">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tagline overlay */}
          <div className="absolute bottom-6 right-6 max-w-[300px] text-right hidden lg:block">
            <p className="text-[.7rem] text-gray-500 leading-relaxed italic">
              &ldquo;A Hermosillo address built for manufacturing, logistics,
              distribution and future intermodal connectivity.&rdquo;
            </p>
          </div>
        </div>

        {/* Location callouts — INSIDE the pinned wrapper so they're visible during pin */}
        <div ref={calloutsRef} className="px-6 lg:px-[7vw] pt-4 pb-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-white/[.04]">
          {[
            { icon: "fa-industry", title: "Industrial Corridor", sub: "Adjacent to major manufacturing users" },
            { icon: "fa-road", title: "Federal Highway Access", sub: "Regional links to Nogales and the US border" },
            { icon: "fa-train", title: "Intermodal Proximity", sub: "Approx. 1 km from freight transfer infrastructure" },
            { icon: "fa-ship", title: "Port & Airport Reach", sub: "Regional logistics support for domestic and export flows" },
          ].map((item) => (
            <div key={item.title} className="loc-callout flex items-start gap-4 p-4 border-r border-b border-white/[.04] last:border-r-0">
              <i className={`fa-solid ${item.icon} text-gold text-lg mt-0.5`} />
              <div>
                <strong className="block text-sm text-cream font-medium">{item.title}</strong>
                <span className="text-xs text-gray-500">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
