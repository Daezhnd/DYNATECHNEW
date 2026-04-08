"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getBrand } from "@/lib/brand";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

/* ─── Real coordinates (verified) ─── */
const DYNATECH   = [-110.915, 29.000] as [number, number];
const FORD_PLANT = [-110.917, 29.008] as [number, number];

/* ─── Camera keyframes for scroll-driven animation ─── */
const CAM_START = { center: [-110.955, 29.060] as [number, number], zoom: 10.2,  pitch: 0,  bearing: 0 };
const CAM_END   = { center: [-110.914, 29.003] as [number, number], zoom: 13.8, pitch: 50, bearing: -15 };

const locationCopyByLanguage = {
  en: {
    referencePoints: [
      { coords: [-110.955, 29.070] as [number, number], label: "Blvd. Periférico", icon: "road" },
      { coords: [-110.975, 29.095] as [number, number], label: "Federal Highway 15", icon: "highway" },
      { coords: [-110.990, 29.130] as [number, number], label: "→ Nogales / US Border", icon: "arrow" },
      { coords: [-110.940, 28.960] as [number, number], label: "→ Guaymas / Port", icon: "arrow" },
      { coords: [-110.950, 29.100] as [number, number], label: "Downtown Hermosillo", icon: "city" },
    ],
    legend: [
      { color: "#c9a84c", label: "Dynatech South", shape: "pin" },
      { color: "#ffffff", label: "Ford Hermosillo Plant", shape: "pin" },
      { color: "rgba(201,168,76,0.25)", label: "Industrial Zone", shape: "area" },
      { color: "#64748b", label: "Reference Points", shape: "dot" },
    ],
    stats: [
      { value: 280, suffix: "+", unit: "km", label: "to the US Border" },
      { value: 4, suffix: "", unit: "", label: "Major Highway Corridors" },
      { value: 2, suffix: "nd", unit: "", label: "Largest City in NW Mexico" },
      { value: 1, suffix: "", unit: "km", label: "to Intermodal Rail Access" },
    ],
    callouts: [
      {
        num: "01",
        title: "Position inside Hermosillo",
        heading: "Strategic Position Within the City",
        text: "Located in Hermosillo's expanding southeast industrial corridor, adjacent to Ford's stamping and assembly plant and within the city's primary manufacturing zone. The park benefits from proximity to urban services, workforce availability and established industrial infrastructure.",
        metric: "SE Corridor",
        metricLabel: "Industrial positioning",
        chips: ["Ford adjacency", "Urban services", "Workforce access"],
      },
      {
        num: "02",
        title: "Highway corridors",
        heading: "Highway Corridor Connectivity",
        text: "Direct access to Federal Highway 15 and Blvd. Periférico connects Dynatech South to Nogales (US border), Guaymas (Pacific port) and key northern Mexico industrial cities. Four major highway corridors serve the region.",
        metric: "4 Routes",
        metricLabel: "Major corridor links",
        chips: ["Nogales", "Guaymas", "Federal 15"],
      },
      {
        num: "03",
        title: "Northern Mexico markets",
        heading: "Access to Northern Mexico Markets",
        text: "Hermosillo sits at the center of Mexico's northwest manufacturing belt. From here, operators can reach Monterrey, Ciudad Juárez, Tijuana and the broader northern Mexico industrial ecosystem through established freight and distribution routes.",
        metric: "NW Belt",
        metricLabel: "Industrial market reach",
        chips: ["Tijuana", "Juarez", "Monterrey"],
      },
      {
        num: "04",
        title: "International projection",
        heading: "International Market Projection",
        text: "280 km from the Nogales border crossing, one of the most active commercial ports between Mexico and the US. Pacific port access via Guaymas enables international cargo flows and cross-border trade route integration.",
        metric: "280 km",
        metricLabel: "To Nogales crossing",
        chips: ["US border", "Pacific port", "Trade routes"],
      },
      {
        num: "05",
        title: "Hermosillo as an industrial destination",
        heading: "Hermosillo as an Industrial Destination",
        text: "A growing city with competitive labor costs, established automotive and manufacturing sectors, expanding logistics capacity and a business-friendly environment. Hermosillo combines the operational advantages of northern Mexico with lower costs than border cities.",
        metric: "2nd City",
        metricLabel: "NW Mexico scale",
        chips: ["Competitive labor", "Industrial base", "Lower costs"],
      },
    ],
    hero: {
      eyebrow: "Strategic Location",
      headingLead: "Hermosillo's",
      headingAccent: "competitive edge",
      headingTrail: "for industry, logistics & cross-border trade",
      body:
        "Strategically positioned in northwest Mexico, Hermosillo connects manufacturing operations with US markets, Pacific ports and northern Mexico's most dynamic industrial corridors.",
    },
    map: {
      eyebrow: "Interactive Map",
      headingLead: "Why Hermosillo is a",
      headingAccent: "competitive destination",
      headingTrail: "for industry and logistics",
      body:
        "Dynatech South is strategically located in Hermosillo, Sonora, a growing industrial city with strong manufacturing capabilities, logistics potential and connectivity to major trade corridors.",
      legendTitle: "Map Legend",
      quote:
        "Not just where Dynatech South is located, but why Hermosillo is a competitive point for industrial and logistics development.",
    },
    summaryCards: [
      {
        icon: "fa-map-location-dot",
        title: "Location in Hermosillo",
        sub: "Within the city's expanding southeast industrial corridor",
      },
      {
        icon: "fa-road",
        title: "Highway Corridors",
        sub: "Connected to federal routes toward Nogales, Guaymas and northern Mexico",
      },
      {
        icon: "fa-globe-americas",
        title: "International Projection",
        sub: "Access to US markets, Pacific ports and cross-border trade routes",
      },
      {
        icon: "fa-city",
        title: "Hermosillo as Industrial Hub",
        sub: "Growing manufacturing city with talent, services and competitive costs",
      },
    ],
    advantages: {
      eyebrow: "Location Advantages",
      headingLead: "Five reasons",
      headingAccent: "Hermosillo",
      headingTrail: "stands out",
    },
    quickRead: {
      label: "Quick read",
      valueNote: "Visual anchor for this location advantage",
    },
    popups: {
      industrialPark: "Industrial Park",
      adjacentToFord: "467+ ha • Hermosillo, Sonora<br/>Adjacent to Ford Hermosillo Plant",
      fordEyebrow: "OEM Anchor",
      fordBody: "Stamping &amp; Assembly<br/>Hermosillo, Sonora",
    },
  },
  es: {
    referencePoints: [
      { coords: [-110.955, 29.070] as [number, number], label: "Blvd. Periférico", icon: "road" },
      { coords: [-110.975, 29.095] as [number, number], label: "Carretera Federal 15", icon: "highway" },
      { coords: [-110.990, 29.130] as [number, number], label: "→ Nogales / Frontera EUA", icon: "arrow" },
      { coords: [-110.940, 28.960] as [number, number], label: "→ Guaymas / Puerto", icon: "arrow" },
      { coords: [-110.950, 29.100] as [number, number], label: "Centro de Hermosillo", icon: "city" },
    ],
    legend: [
      { color: "#c9a84c", label: "Dynatech Sur", shape: "pin" },
      { color: "#ffffff", label: "Planta Ford Hermosillo", shape: "pin" },
      { color: "rgba(201,168,76,0.25)", label: "Zona industrial", shape: "area" },
      { color: "#64748b", label: "Puntos de referencia", shape: "dot" },
    ],
    stats: [
      { value: 280, suffix: "+", unit: "km", label: "a la frontera con EUA" },
      { value: 4, suffix: "", unit: "", label: "Corredores carreteros principales" },
      { value: 2, suffix: "a", unit: "", label: "Ciudad más grande del noroeste" },
      { value: 1, suffix: "", unit: "km", label: "al acceso ferroviario intermodal" },
    ],
    callouts: [
      {
        num: "01",
        title: "Ubicación dentro de Hermosillo",
        heading: "Posición estratégica dentro de la ciudad",
        text: "Ubicado en el corredor industrial en expansión al sureste de Hermosillo, junto a la planta de estampado y ensamble de Ford y dentro de la principal zona manufacturera de la ciudad. El parque se beneficia de la cercanía a servicios urbanos, disponibilidad de talento e infraestructura industrial establecida.",
        metric: "Corredor SE",
        metricLabel: "Posición industrial",
        chips: ["Vecindad con Ford", "Servicios urbanos", "Acceso a talento"],
      },
      {
        num: "02",
        title: "Corredores carreteros",
        heading: "Conectividad por corredores carreteros",
        text: "El acceso directo a la Carretera Federal 15 y al Blvd. Periférico conecta a Dynatech Sur con Nogales, Guaymas y las principales ciudades industriales del norte de México. La región cuenta con cuatro corredores carreteros de alta relevancia.",
        metric: "4 Rutas",
        metricLabel: "Enlaces carreteros",
        chips: ["Nogales", "Guaymas", "Federal 15"],
      },
      {
        num: "03",
        title: "Mercados del norte de México",
        heading: "Acceso a mercados del norte de México",
        text: "Hermosillo se ubica en el centro del cinturón manufacturero del noroeste del país. Desde aquí es posible atender Monterrey, Ciudad Juárez, Tijuana y el ecosistema industrial del norte mediante rutas consolidadas de carga y distribución.",
        metric: "Cinturón NW",
        metricLabel: "Alcance industrial",
        chips: ["Tijuana", "Juárez", "Monterrey"],
      },
      {
        num: "04",
        title: "Proyección internacional",
        heading: "Proyección a mercados internacionales",
        text: "A 280 km del cruce fronterizo de Nogales, uno de los puntos comerciales más activos entre México y Estados Unidos. El acceso al Pacífico vía Guaymas habilita flujos internacionales de carga e integración con rutas de comercio exterior.",
        metric: "280 km",
        metricLabel: "A Nogales",
        chips: ["Frontera EUA", "Puerto Pacífico", "Rutas comerciales"],
      },
      {
        num: "05",
        title: "Hermosillo como destino industrial",
        heading: "Hermosillo como destino industrial",
        text: "Una ciudad en crecimiento con costos laborales competitivos, sectores automotriz y manufacturero consolidados, capacidad logística en expansión y un entorno favorable para hacer negocios. Hermosillo combina las ventajas operativas del norte con costos menores a los de ciudades fronterizas.",
        metric: "2a Ciudad",
        metricLabel: "Escala del noroeste",
        chips: ["Talento competitivo", "Base industrial", "Menores costos"],
      },
    ],
    hero: {
      eyebrow: "Ubicación Estratégica",
      headingLead: "La",
      headingAccent: "ventaja competitiva",
      headingTrail: "de Hermosillo para industria, logística y comercio exterior",
      body:
        "Ubicado estratégicamente en el noroeste de México, Hermosillo conecta operaciones manufactureras con mercados de Estados Unidos, puertos del Pacífico y los corredores industriales más dinámicos del norte del país.",
    },
    map: {
      eyebrow: "Mapa Interactivo",
      headingLead: "Por qué Hermosillo es un",
      headingAccent: "destino competitivo",
      headingTrail: "para industria y logística",
      body:
        "Dynatech Sur se ubica estratégicamente en Hermosillo, Sonora, una ciudad industrial en crecimiento con fuerte capacidad manufacturera, potencial logístico y conexión a corredores comerciales clave.",
      legendTitle: "Leyenda del mapa",
      quote:
        "No solo dónde se ubica Dynatech Sur, sino por qué Hermosillo es un punto competitivo para el desarrollo industrial y logístico.",
    },
    summaryCards: [
      {
        icon: "fa-map-location-dot",
        title: "Ubicación en Hermosillo",
        sub: "Dentro del corredor industrial en expansión al sureste de la ciudad",
      },
      {
        icon: "fa-road",
        title: "Corredores carreteros",
        sub: "Conectado a rutas federales hacia Nogales, Guaymas y el norte de México",
      },
      {
        icon: "fa-globe-americas",
        title: "Proyección internacional",
        sub: "Acceso a mercados de EUA, puertos del Pacífico y rutas de comercio exterior",
      },
      {
        icon: "fa-city",
        title: "Hermosillo como hub industrial",
        sub: "Ciudad manufacturera en crecimiento con talento, servicios y costos competitivos",
      },
    ],
    advantages: {
      eyebrow: "Ventajas de ubicación",
      headingLead: "Cinco razones por las que",
      headingAccent: "Hermosillo",
      headingTrail: "destaca",
    },
    quickRead: {
      label: "Lectura rápida",
      valueNote: "Ancla visual para esta ventaja de ubicación",
    },
    popups: {
      industrialPark: "Parque Industrial",
      adjacentToFord: "467+ ha • Hermosillo, Sonora<br/>Junto a la planta Ford Hermosillo",
      fordEyebrow: "Ancla OEM",
      fordBody: "Estampado y Ensamble<br/>Hermosillo, Sonora",
    },
  },
} as const satisfies Record<
  Language,
  {
    referencePoints: { coords: [number, number]; label: string; icon: string }[];
    legend: { color: string; label: string; shape: string }[];
    stats: { value: number; suffix: string; unit: string; label: string }[];
    callouts: {
      num: string;
      title: string;
      heading: string;
      text: string;
      metric: string;
      metricLabel: string;
      chips: string[];
    }[];
    hero: {
      eyebrow: string;
      headingLead: string;
      headingAccent: string;
      headingTrail: string;
      body: string;
    };
    map: {
      eyebrow: string;
      headingLead: string;
      headingAccent: string;
      headingTrail: string;
      body: string;
      legendTitle: string;
      quote: string;
    };
    summaryCards: { icon: string; title: string; sub: string }[];
    advantages: {
      eyebrow: string;
      headingLead: string;
      headingAccent: string;
      headingTrail: string;
    };
    quickRead: {
      label: string;
      valueNote: string;
    };
    popups: {
      industrialPark: string;
      adjacentToFord: string;
      fordEyebrow: string;
      fordBody: string;
    };
  }
>;

/* ─── Per-panel background images ─── */
const PANEL_BG_IMAGES = [
  "/reference-frames/residential.jpg",
  "/reference-frames/industrial-spanish.jpg",
  "/reference-frames/phase-2.jpg",
  "/reference-frames/industrial-english.jpg",
  "/reference-frames/residential.jpg",
];

/* ─── Corner bracket marks component ─── */
function CornerBrackets() {
  const style = {
    position: "absolute" as const,
    width: "20px",
    height: "20px",
    pointerEvents: "none" as const,
  };
  const borderColor = "rgba(201,168,76,0.12)";
  return (
    <>
      {/* Top-left */}
      <span style={{ ...style, top: 0, left: 0, borderTop: `1px solid ${borderColor}`, borderLeft: `1px solid ${borderColor}` }} />
      {/* Top-right */}
      <span style={{ ...style, top: 0, right: 0, borderTop: `1px solid ${borderColor}`, borderRight: `1px solid ${borderColor}` }} />
      {/* Bottom-left */}
      <span style={{ ...style, bottom: 0, left: 0, borderBottom: `1px solid ${borderColor}`, borderLeft: `1px solid ${borderColor}` }} />
      {/* Bottom-right */}
      <span style={{ ...style, bottom: 0, right: 0, borderBottom: `1px solid ${borderColor}`, borderRight: `1px solid ${borderColor}` }} />
    </>
  );
}

/* Linear interpolation helper */
function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

export default function Location() {
  const [activePanel, setActivePanel] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroHeadRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLSpanElement>(null);
  const orbLayerRef = useRef<HTMLDivElement>(null);
  const mapWrapRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);
  const hScrollPinRef = useRef<HTMLDivElement>(null);
  const hScrollTrackRef = useRef<HTMLDivElement>(null);
  const hProgressRef = useRef<HTMLDivElement>(null);
  const mapInst = useRef<unknown>(null);
  const { language } = useLanguage();
  const brand = getBrand(language);
  const copy = locationCopyByLanguage[language];

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ══════════════════════════════════════════
         LOCATION HERO — Full viewport intro
         ══════════════════════════════════════════ */

      /* Outline text parallax */
      if (outlineRef.current) {
        gsap.to(outlineRef.current, {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* Orb layer parallax */
      if (orbLayerRef.current) {
        gsap.to(orbLayerRef.current, {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      /* Hero headline reveal */
      if (heroHeadRef.current) {
        gsap.fromTo(
          heroHeadRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
            scrollTrigger: { trigger: heroHeadRef.current, start: "top 85%" },
          }
        );
      }

      /* Stat counters — staggered scroll-triggered reveal */
      if (statsRef.current) {
        const statCards = statsRef.current.querySelectorAll(".loc-stat-card");
        gsap.fromTo(
          statCards,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: statsRef.current, start: "top 80%" },
          }
        );

        /* Animate counter numbers */
        statCards.forEach((card, i) => {
          const numEl = card.querySelector(".loc-stat-num");
          if (!numEl) return;
          const target = copy.stats[i].value;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
            onUpdate: () => {
              numEl.textContent = Math.round(obj.val).toString();
            },
          });
        });
      }

      /* ══════════════════════════════════════════
         MAP SECTION — existing animations
         ══════════════════════════════════════════ */

      /* Header reveal */
      gsap.fromTo(headRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 85%" } }
      );

      /* Legend fade in */
      gsap.fromTo(legendRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: mapWrapRef.current, start: "top 50%" } }
      );

      /* Location callouts — initial hidden state */
      gsap.set(".loc-callout", { y: 25, opacity: 0 });

      /* ══════════════════════════════════════════
         EXPANDED CALLOUTS — Horizontal scroll pinned
         ══════════════════════════════════════════ */
      if (hScrollPinRef.current && hScrollTrackRef.current) {
        const track = hScrollTrackRef.current;
        const panels = track.querySelectorAll<HTMLElement>(".hscroll-panel");
        const totalWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;

        // Horizontal scroll animation
        const hScrollTween = gsap.to(track, {
          x: -(totalWidth - viewportWidth),
          ease: "none",
          scrollTrigger: {
            trigger: hScrollPinRef.current,
            start: "top top",
            end: "+=" + (totalWidth - viewportWidth),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Update progress bar
              if (hProgressRef.current) {
                hProgressRef.current.style.width = `${self.progress * 100}%`;
              }
              // Determine active panel index from progress
              const panelCount = panels.length;
              const idx = Math.min(
                Math.floor(self.progress * panelCount),
                panelCount - 1
              );
              setActivePanel(idx);
            },
          },
        });

        // Panel content fade-in as each enters viewport (skip first — already visible)
        panels.forEach((panel, idx) => {
          if (idx === 0) return;
          const inner = panel.querySelector(".hscroll-panel-inner");
          if (!inner) return;
          gsap.fromTo(
            inner,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: hScrollTween,
                start: "left 80%",
                end: "left 40%",
                scrub: true,
              },
            }
          );
        });
      }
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
            properties: { name: brand.fullName },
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
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">${copy.popups.industrialPark}</div>
                <div style="font-size:1rem; font-family:'DM Serif Display',serif; color:#f4f0ea; margin-bottom:8px;">${brand.shortName}</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">${copy.popups.adjacentToFord}</div>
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
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">${copy.popups.fordEyebrow}</div>
                <div style="font-size:1rem; font-family:'DM Serif Display',serif; color:#f4f0ea; margin-bottom:8px;">${copy.legend[1].label}</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">${copy.popups.fordBody}</div>
              </div>
            `)
          )
          .addTo(map);

        /* ── Reference markers (start hidden) ── */
        copy.referencePoints.forEach((pt) => {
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
  }, [brand.fullName, brand.shortName, copy, language]);

  return (
    <section id="location" ref={sectionRef} className="relative bg-dark-900 section-shell">
      {/* Pulse keyframes */}
      <style>{`
        @keyframes mapPulse {
          0%   { transform: scale(0.8); opacity: 1; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes statGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0); }
          50% { box-shadow: 0 0 40px 4px rgba(201,168,76,.08); }
        }
      `}</style>

      {/* ╔══════════════════════════════════════════════════════════════╗
          ║  1. LOCATION HERO — Full-viewport intro with stats         ║
          ╚══════════════════════════════════════════════════════════════╝ */}
      <div ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">

        {/* Parallax orbs */}
        <div ref={orbLayerRef} className="pointer-events-none" aria-hidden>
          <div className="orb orb-gold" style={{ width: "50vw", height: "50vw", top: "-10%", left: "-12%"  }} />
          <div className="orb orb-warm" style={{ width: "38vw", height: "38vw", bottom: "5%",  right: "-8%" }} />
          <div className="orb orb-gold" style={{ width: "22vw", height: "22vw", top: "40%",    left: "55%"  }} />
        </div>

        {/* Light sweep */}
        <div className="light-sweep" aria-hidden />

        {/* Outline background text */}
        <span
          ref={outlineRef}
          aria-hidden
          className="absolute font-serif select-none pointer-events-none"
          style={{
            fontSize: "clamp(6rem, 16vw, 16rem)",
            lineHeight: 1,
            top: "12%",
            left: "-3%",
            color: "transparent",
            WebkitTextStroke: "1px rgba(201,168,76,.07)",
            whiteSpace: "nowrap",
          }}
        >
          HERMOSILLO
        </span>

        {/* Content */}
        <div ref={heroHeadRef} className="relative z-10 px-6 lg:px-[7vw] py-24 lg:py-32 opacity-0">

          {/* Eyebrow */}
          <p className="eyebrow mb-6">{copy.hero.eyebrow}</p>

          {/* Headline */}
          <h2 className="font-serif text-[clamp(2.4rem,5.5vw,4.6rem)] text-cream leading-[1.08] max-w-[900px] mb-6">
            {copy.hero.headingLead}{" "}
            <em className="italic text-gold">{copy.hero.headingAccent}</em>{" "}
            {copy.hero.headingTrail}
          </h2>

          {/* Subhead */}
          <p className="text-base lg:text-lg text-gray-400 max-w-[620px] leading-relaxed mb-16">
            {copy.hero.body}
          </p>

          {/* ── Stat counters ── */}
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 max-w-[1100px]">
            {copy.stats.map((stat, i) => (
              <div
                key={i}
                className="loc-stat-card relative p-6 lg:p-8 border border-white/[.06] bg-white/[.02] backdrop-blur-sm opacity-0"
                style={{ animation: "statGlow 6s ease-in-out infinite", animationDelay: `${i * 1.5}s` }}
              >
                {/* Gold top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="loc-stat-num font-serif text-[clamp(2.2rem,4vw,3.6rem)] text-cream leading-none">
                    0
                  </span>
                  {stat.suffix && (
                    <span className="font-serif text-[clamp(1.2rem,2vw,1.8rem)] text-gold leading-none">
                      {stat.suffix}
                    </span>
                  )}
                  {stat.unit && (
                    <span className="text-sm text-gray-500 ml-1 uppercase tracking-wider">
                      {stat.unit}
                    </span>
                  )}
                </div>
                <p className="text-sm lg:text-base text-gray-400 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade into map section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent pointer-events-none" />
      </div>


      {/* ╔══════════════════════════════════════════════════════════════╗
          ║  2. MAP SECTION — existing pinned map with all logic       ║
          ╚══════════════════════════════════════════════════════════════╝ */}
      <div ref={mapWrapRef} className="relative bg-dark-900">
        {/* Section Header — inside pinned wrapper */}
        <div ref={headRef} className="px-6 lg:px-[7vw] pt-6 pb-8 opacity-0">
          <p className="eyebrow">{copy.map.eyebrow}</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.8rem)] text-cream leading-[1.12] max-w-[680px]">
              {copy.map.headingLead}{" "}
              <em className="italic text-gold">{copy.map.headingAccent}</em>{" "}
              {copy.map.headingTrail}
            </h2>
            <p className="text-sm text-gray-400 max-w-[360px] leading-relaxed">
              {copy.map.body}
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
            <p className="text-[.6rem] tracking-[.2em] uppercase text-gold mb-3 font-medium">{copy.map.legendTitle}</p>
            <ul className="space-y-2.5">
              {copy.legend.map((item) => (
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
              {`“${copy.map.quote}”`}
            </p>
          </div>
        </div>

        {/* Location callouts — INSIDE the pinned wrapper so they're visible during pin */}
        <div ref={calloutsRef} className="px-6 lg:px-[7vw] pt-4 pb-2 grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-white/[.04]">
          {copy.summaryCards.map((item) => (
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


      {/* ╔══════════════════════════════════════════════════════════════╗
          ║  3. EXPANDED CALLOUTS — Horizontal scroll pinned section    ║
          ╚══════════════════════════════════════════════════════════════╝ */}
      <div
        ref={hScrollPinRef}
        className="relative bg-dark-900 overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        {/* Background orbs */}
        <div className="pointer-events-none" aria-hidden>
          <div className="orb orb-gold" style={{ width: "35vw", height: "35vw", top: "10%", right: "-10%" }} />
          <div className="orb orb-warm" style={{ width: "28vw", height: "28vw", bottom: "15%", left: "-5%" }} />
        </div>

        {/* Sticky eyebrow + heading (visible during horizontal scroll) */}
        <div className="absolute top-0 left-0 right-0 z-20 px-6 lg:px-[7vw] pt-10 pb-6 pointer-events-none">
          <p className="eyebrow mb-3">{copy.advantages.eyebrow}</p>
          <h3 className="font-serif text-[clamp(1.4rem,2.8vw,2.2rem)] text-cream leading-[1.12] max-w-[600px]">
            {copy.advantages.headingLead}{" "}
            <em className="italic text-gold">{copy.advantages.headingAccent}</em>{" "}
            {copy.advantages.headingTrail}
          </h3>
        </div>

        {/* ── Vertical progress indicator (left edge) ── */}
        <div
          className="absolute left-6 lg:left-10 top-1/2 z-30 flex flex-col items-center -translate-y-1/2 pointer-events-none"
          style={{ gap: 0 }}
        >
          {copy.callouts.map((_, i) => {
            const isActive = i === activePanel;
            return (
              <div key={i} className="flex flex-col items-center">
                {/* Connecting line above (not on first dot) */}
                {i > 0 && (
                  <div
                    className="w-px"
                    style={{
                      height: "24px",
                      background: i <= activePanel
                        ? "rgba(201,168,76,0.5)"
                        : "rgba(201,168,76,0.12)",
                      transition: "background 0.4s ease",
                    }}
                  />
                )}
                {/* Dot */}
                <div
                  style={{
                    width: isActive ? "10px" : "5px",
                    height: isActive ? "10px" : "5px",
                    borderRadius: "50%",
                    background: isActive ? "#c9a84c" : "rgba(201,168,76,0.25)",
                    boxShadow: isActive ? "0 0 10px rgba(201,168,76,0.5)" : "none",
                    transition: "all 0.4s ease",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Horizontal scroll track */}
        <div
          ref={hScrollTrackRef}
          className="flex items-center"
          style={{
            willChange: "transform",
            height: "100vh",
          }}
        >
          {copy.callouts.map((item, i) => (
            <div
              key={item.num}
              className="hscroll-panel relative shrink-0 flex items-center justify-center"
              style={{ width: "80vw", height: "100vh", paddingTop: "6rem" }}
            >
              {/* Per-panel background image */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
                <Image
                  src={PANEL_BG_IMAGES[i]}
                  alt=""
                  fill
                  className="object-cover opacity-[0.1]"
                  sizes="80vw"
                  priority={i === 0}
                />
                {/* Dark gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(120deg, rgba(8,11,16,0.92) 0%, rgba(8,11,16,0.78) 45%, rgba(8,11,16,0.9) 100%)",
                  }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.14),transparent_36%)]" />
              </div>

              {/* Panel separator line (not on first panel) */}
              {i > 0 && (
                <div
                  className="absolute left-0 top-[15%] bottom-[15%] w-px"
                  style={{
                    background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.15) 30%, rgba(201,168,76,0.15) 70%, transparent)",
                  }}
                />
              )}

              <div className={`hscroll-panel-inner relative w-full px-10 lg:px-16 max-w-[1120px] ${i === 0 ? "" : "opacity-0"}`}>
                {/* Corner bracket marks */}
                <CornerBrackets />

                <div className="relative grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
                  <div className="flex items-start gap-8 lg:gap-14">
                    <div className="shrink-0 flex items-start gap-6">
                      <span
                        className="font-serif leading-none text-gold/30 select-none"
                        style={{ fontSize: "clamp(5rem, 10vw, 10rem)" }}
                      >
                        {item.num}
                      </span>
                      <div
                        className="hidden lg:block w-[2px] mt-4"
                        style={{
                          height: "6rem",
                          background: "linear-gradient(to bottom, rgba(201,168,76,0.7), rgba(201,168,76,0.15), transparent)",
                        }}
                      />
                    </div>

                    <div className="flex-1 max-w-[560px] pt-4 lg:pt-6">
                      <p className="text-[.65rem] tracking-[.2em] uppercase text-gold/60 mb-3">
                        {item.title}
                      </p>
                      <h4 className="font-serif text-[clamp(1.4rem,2.6vw,2.2rem)] text-cream leading-snug mb-5">
                        {item.heading}
                      </h4>
                      <p className="text-sm lg:text-base text-gray-400 leading-relaxed mb-6">
                        {item.text}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.chips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-gold/15 bg-white/[0.02] px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em] text-gray-300"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -inset-6 rounded-full bg-gold/[0.05] blur-3xl" />
                    <div className="relative overflow-hidden rounded-sm border border-gold/15 bg-dark-800/75 backdrop-blur-sm">
                      <div className="relative h-[220px] overflow-hidden">
                        <Image
                          src={PANEL_BG_IMAGES[i]}
                          alt=""
                          fill
                          className="object-cover opacity-65"
                          sizes="340px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/25 to-transparent" />
                        <svg
                          className="absolute right-4 top-4 h-20 w-20 text-gold/25"
                          viewBox="0 0 80 80"
                          fill="none"
                          aria-hidden="true"
                        >
                          <rect x="10" y="10" width="60" height="60" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                          <path d="M10 26H70M10 42H70M10 58H70M26 10V70M42 10V70M58 10V70" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
                        </svg>
                        <div className="absolute left-4 top-4 rounded-full border border-gold/20 bg-dark-900/80 px-3 py-1 text-[0.62rem] uppercase tracking-[0.24em] text-gold/80">
                          {item.metricLabel}
                        </div>
                      </div>
                      <div className="border-t border-white/[0.06] px-5 py-4">
                        <p className="text-[0.65rem] uppercase tracking-[0.22em] text-gold/55 mb-2">
                          {copy.quickRead.label}
                        </p>
                        <div className="flex items-end justify-between gap-4">
                          <strong className="font-serif text-[1.6rem] leading-none text-cream">
                            {item.metric}
                          </strong>
                          <span className="text-xs text-gray-400 leading-relaxed max-w-[150px] text-right">
                            {copy.quickRead.valueNote}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress bar at bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-white/[.06]">
          <div
            ref={hProgressRef}
            className="h-full bg-gold/70"
            style={{ width: "0%", transition: "none" }}
          />
        </div>
      </div>

    </section>
  );
}
