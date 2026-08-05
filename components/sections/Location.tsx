"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getBrand } from "@/lib/brand";
import { locationPanelDroneFrames } from "@/lib/droneFrames";
import type { Language } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

/* Public-map centers: Dynatech tenant cluster and Ford industrial site. */
const DYNATECH = [-110.9085, 28.9955] as [number, number];
const FORD_PLANT = [-110.91662, 29.01351] as [number, number];

const CAM_END = {
  center: [-110.91256, 29.0045] as [number, number],
  zoom: 13.15,
  pitch: 20,
  bearing: 0,
};

const locationCopyByLanguage = {
  en: {
    legend: [
      { color: "#c9a84c", label: "Dynatech Sur" },
      { color: "#ffffff", label: "Ford Hermosillo Plant" },
    ],
    stats: [
      { value: 280, suffix: "+", unit: "km", label: "to the US Border" },
      { value: 4, suffix: "", unit: "", label: "Major Highway Corridors" },
      { value: 2, suffix: "nd", unit: "", label: "Largest City in NW Mexico" },
      { value: 1, suffix: "", unit: "km", label: "to intermodal rail terminal" },
    ],
    callouts: [
      {
        num: "01",
        title: "Position inside Hermosillo",
        heading: "Strategic Position Within the City",
        text: "Located in Hermosillo's expanding southeast industrial corridor, adjacent to Ford's stamping and assembly plant and within the city's primary manufacturing zone. The park benefits from proximity to urban services, workforce availability and established industrial infrastructure.",
        metric: "SE Corridor",
        metricLabel: "Industrial positioning",
      },
      {
        num: "02",
        title: "Ferromex intermodal access",
        heading: "Ferromex Intermodal 1 km Away",
        text: "Dynatech Sur sits approximately 1 km from the Ferromex intermodal platform, which includes a 30-hectare intermodal area. This proximity supports multimodal freight movement and future logistics expansion.",
        metric: "1 km",
        metricLabel: "30 ha intermodal",
      },
      {
        num: "03",
        title: "Highway corridors",
        heading: "Highway Corridor Connectivity",
        text: "Direct access to Federal Highway 15, Blvd. Periférico and the nearby Hermosillo North–South Bypass connects Dynatech Sur to Nogales (US border), Guaymas (Pacific port) and key northern Mexico industrial cities.",
        metric: "4 Routes",
        metricLabel: "Major corridor links",
      },
      {
        num: "04",
        title: "Northern Mexico markets",
        heading: "Access to Northern Mexico Markets",
        text: "Hermosillo sits at the center of Mexico's northwest manufacturing belt. From here, operators can reach Monterrey, Ciudad Juárez, Tijuana and the broader northern Mexico industrial ecosystem through established freight and distribution routes.",
        metric: "NW Belt",
        metricLabel: "Industrial market reach",
      },
      {
        num: "05",
        title: "International projection",
        heading: "International Market Projection",
        text: "280 km from the Nogales border crossing, one of the most active commercial ports between Mexico and the US. Pacific port access via Guaymas enables international cargo flows and cross-border trade route integration.",
        metric: "280 km",
        metricLabel: "To Nogales crossing",
      },
      {
        num: "06",
        title: "Hermosillo as an industrial destination",
        heading: "Hermosillo as an Industrial Destination",
        text: "A growing city with competitive labor costs, established automotive and manufacturing sectors, expanding logistics capacity and a business-friendly environment. Hermosillo combines the operational advantages of northern Mexico with lower costs than border cities.",
        metric: "2nd City",
        metricLabel: "NW Mexico scale",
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
      eyebrow: "Strategic Location",
      headingLead: "Why Hermosillo is a",
      headingAccent: "competitive destination",
      headingTrail: "for industry and logistics",
      body:
        "Dynatech Sur is strategically located in Hermosillo, Sonora, a growing industrial city with strong manufacturing capabilities, logistics potential and connectivity to major trade corridors.",
      legendTitle: "Map Legend",
      loading: "Loading interactive map",
      unavailable: "Interactive map temporarily unavailable",
      fallback:
        "Dynatech Sur is located beside the Ford Hermosillo plant in the southeast industrial corridor, approximately 1 km from the Ferromex intermodal terminal.",
      quote:
        "Not just where Dynatech Sur is located, but why Hermosillo is a competitive point for industrial and logistics development.",
    },
    summaryCards: [
      {
        icon: "fa-map-location-dot",
        title: "Location in Hermosillo",
        sub: "Within the city's expanding southeast industrial corridor",
      },
      {
        icon: "fa-train",
        title: "Ferromex Intermodal",
        sub: "Approximately 1 km away with a 30-hectare intermodal platform",
      },
      {
        icon: "fa-road",
        title: "Highway Corridors",
        sub: "Connected to federal routes toward Nogales, Guaymas and northern Mexico",
      },
      {
        icon: "fa-route",
        title: "Northern Mexico Markets",
        sub: "Reach into the northwest manufacturing belt and regional industrial cities",
      },
      {
        icon: "fa-globe-americas",
        title: "International Projection",
        sub: "Access to US markets, Pacific ports and cross-border trade routes",
      },
      {
        icon: "fa-arrows-up-down",
        title: "North–South Bypass",
        sub: "Close to Hermosillo's bypass for efficient freight movement across the city",
      },
    ],
    advantages: {
      eyebrow: "Location & Connectivity",
      headingLead: "Six reasons",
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
    legend: [
      { color: "#c9a84c", label: "Dynatech Sur" },
      { color: "#ffffff", label: "Planta Ford Hermosillo" },
    ],
    stats: [
      { value: 280, suffix: "+", unit: "km", label: "a la frontera con EUA" },
      { value: 4, suffix: "", unit: "", label: "Corredores carreteros principales" },
      { value: 2, suffix: "a", unit: "", label: "Ciudad más grande del noroeste" },
      { value: 1, suffix: "", unit: "km", label: "a la terminal ferroviaria intermodal" },
    ],
    callouts: [
      {
        num: "01",
        title: "Ubicación dentro de Hermosillo",
        heading: "Posición estratégica dentro de la ciudad",
        text: "Ubicado en el corredor industrial en expansión al sureste de Hermosillo, junto a la planta de estampado y ensamble de Ford y dentro de la principal zona manufacturera de la ciudad. El parque se beneficia de la cercanía a servicios urbanos, disponibilidad de talento e infraestructura industrial establecida.",
        metric: "Corredor SE",
        metricLabel: "Posición industrial",
      },
      {
        num: "02",
        title: "Intermodal de Ferromex",
        heading: "Intermodal de Ferromex a 1 km",
        text: "Dynatech Sur se ubica aproximadamente a 1 km de la plataforma intermodal de Ferromex, la cual contempla un área intermodal de 30 hectáreas. Esta cercanía favorece el movimiento multimodal de carga y futuras operaciones logísticas.",
        metric: "1 km",
        metricLabel: "30 ha intermodal",
      },
      {
        num: "03",
        title: "Corredores carreteros",
        heading: "Conectividad por corredores carreteros",
        text: "El acceso directo a la Carretera Federal 15, al Blvd. Periférico y la cercanía con el Libramiento Norte–Sur de Hermosillo conectan a Dynatech Sur con Nogales, Guaymas y las principales ciudades industriales del norte de México.",
        metric: "4 Rutas",
        metricLabel: "Enlaces carreteros",
      },
      {
        num: "04",
        title: "Mercados del norte de México",
        heading: "Acceso a mercados del norte de México",
        text: "Hermosillo se ubica en el centro del cinturón manufacturero del noroeste del país. Desde aquí es posible atender Monterrey, Ciudad Juárez, Tijuana y el ecosistema industrial del norte mediante rutas consolidadas de carga y distribución.",
        metric: "Cinturón NW",
        metricLabel: "Alcance industrial",
      },
      {
        num: "05",
        title: "Proyección internacional",
        heading: "Proyección a mercados internacionales",
        text: "A 280 km del cruce fronterizo de Nogales, uno de los puntos comerciales más activos entre México y Estados Unidos. El acceso al Pacífico vía Guaymas habilita flujos internacionales de carga e integración con rutas de comercio exterior.",
        metric: "280 km",
        metricLabel: "A Nogales",
      },
      {
        num: "06",
        title: "Hermosillo como destino industrial",
        heading: "Hermosillo como destino industrial",
        text: "Una ciudad en crecimiento con costos laborales competitivos, sectores automotriz y manufacturero consolidados, capacidad logística en expansión y un entorno favorable para hacer negocios. Hermosillo combina las ventajas operativas del norte con costos menores a los de ciudades fronterizas.",
        metric: "2a Ciudad",
        metricLabel: "Escala del noroeste",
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
      eyebrow: "Ubicación estratégica",
      headingLead: "Por qué Hermosillo es un",
      headingAccent: "destino competitivo",
      headingTrail: "para industria y logística",
      body:
        "Dynatech Sur se ubica estratégicamente en Hermosillo, Sonora, una ciudad industrial en crecimiento con fuerte capacidad manufacturera, potencial logístico y conexión a corredores comerciales clave.",
      legendTitle: "Leyenda del mapa",
      loading: "Cargando mapa interactivo",
      unavailable: "Mapa interactivo temporalmente no disponible",
      fallback:
        "Dynatech Sur se ubica junto a la planta Ford Hermosillo, en el corredor industrial del sureste y aproximadamente a 1 km de la terminal intermodal de Ferromex.",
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
        icon: "fa-train",
        title: "Intermodal Ferromex",
        sub: "Aproximadamente a 1 km con una plataforma intermodal de 30 hectáreas",
      },
      {
        icon: "fa-road",
        title: "Corredores carreteros",
        sub: "Conectado a rutas federales hacia Nogales, Guaymas y el norte de México",
      },
      {
        icon: "fa-route",
        title: "Mercados del norte de México",
        sub: "Alcance hacia el cinturón manufacturero del noroeste y otras ciudades industriales",
      },
      {
        icon: "fa-globe-americas",
        title: "Proyección internacional",
        sub: "Acceso a mercados de EUA, puertos del Pacífico y rutas de comercio exterior",
      },
      {
        icon: "fa-arrows-up-down",
        title: "Libramiento Norte–Sur",
        sub: "Cercanía al libramiento de Hermosillo para agilizar el movimiento de carga a través de la ciudad",
      },
    ],
    advantages: {
      eyebrow: "Ubicación y conectividad",
      headingLead: "Seis razones por las que",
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
    legend: { color: string; label: string }[];
    stats: { value: number; suffix: string; unit: string; label: string }[];
    callouts: {
      num: string;
      title: string;
      heading: string;
      text: string;
      metric: string;
      metricLabel: string;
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
      loading: string;
      unavailable: string;
      fallback: string;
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
const PANEL_BG_IMAGES = locationPanelDroneFrames;

export default function Location() {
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
  const mapInst = useRef<unknown>(null);
  const { language } = useLanguage();
  const brand = getBrand(language);
  const copy = locationCopyByLanguage[language];
  const [mapStatus, setMapStatus] = useState<"loading" | "ready" | "error">("loading");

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

      gsap.fromTo(
        ".loc-callout",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: calloutsRef.current,
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".location-detail-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".location-detail-grid",
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    // Dynamic import MapLibre (avoid SSR)
    let destroyed = false;
    const mapLoadTimeout = window.setTimeout(() => {
      if (!destroyed) setMapStatus("error");
    }, 10000);
    const loadingFrame = window.requestAnimationFrame(() => {
      if (!destroyed) setMapStatus("loading");
    });

    import("maplibre-gl").then((ml) => {
      if (destroyed || !mapRef.current || mapInst.current) return;

      const map = new ml.default.Map({
        container: mapRef.current,
        style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
        center: CAM_END.center,
        zoom: CAM_END.zoom,
        pitch: CAM_END.pitch,
        bearing: CAM_END.bearing,
        attributionControl: { compact: true },
        interactive: true,
      });

      mapInst.current = map;
      map.scrollZoom.disable();
      const touchOrNarrowViewport = window.matchMedia(
        "(pointer: coarse), (max-width: 767px)"
      ).matches;
      if (touchOrNarrowViewport) {
        // Keep the page scroll usable when a touch gesture starts over the map.
        // Zoom controls and accessible marker buttons remain available.
        map.dragPan.disable();
        map.touchZoomRotate.disable();
        map.doubleClickZoom.disable();
      }
      map.addControl(new ml.default.NavigationControl({ showCompass: false }), "top-right");

      // Store marker elements for animation
      let dtEl: HTMLDivElement | null = null;
      let fordEl: HTMLDivElement | null = null;

      map.on("load", () => {
        window.clearTimeout(mapLoadTimeout);
        if (!destroyed) setMapStatus("ready");

        /* ── Dynatech marker ── */
        dtEl = document.createElement("div");
        dtEl.className = "map-marker-button";
        dtEl.tabIndex = 0;
        dtEl.setAttribute("role", "button");
        dtEl.setAttribute("aria-label", brand.fullName);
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

        const dynatechMarker = new ml.default.Marker({ element: dtEl, anchor: "bottom" })
          .setLngLat(DYNATECH)
          .setPopup(
            new ml.default.Popup({ offset: 30, closeOnClick: false }).setHTML(`
              <div>
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">${copy.popups.industrialPark}</div>
                <div style="font-size:1rem; font-family:var(--font-dm-serif),serif; color:#f4f0ea; margin-bottom:8px;">${brand.shortName}</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">${copy.popups.adjacentToFord}</div>
              </div>
            `)
          )
          .addTo(map);
        dtEl.addEventListener("focus", () => dtMarker?.dispatchEvent(new MouseEvent("mouseover")));
        dtEl.addEventListener("blur", () => dtMarker?.dispatchEvent(new MouseEvent("mouseout")));
        dtEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            dynatechMarker.togglePopup();
          }
        });

        /* ── Ford marker ── */
        fordEl = document.createElement("div");
        fordEl.className = "map-marker-button";
        fordEl.tabIndex = 0;
        fordEl.setAttribute("role", "button");
        fordEl.setAttribute("aria-label", copy.legend[1].label);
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

        const fordMapMarker = new ml.default.Marker({ element: fordEl, anchor: "bottom" })
          .setLngLat(FORD_PLANT)
          .setPopup(
            new ml.default.Popup({ offset: 28 }).setHTML(`
              <div>
                <div style="font-size:.6rem; letter-spacing:.15em; text-transform:uppercase; color:#c9a84c; margin-bottom:4px;">${copy.popups.fordEyebrow}</div>
                <div style="font-size:1rem; font-family:var(--font-dm-serif),serif; color:#f4f0ea; margin-bottom:8px;">${copy.legend[1].label}</div>
                <div style="font-size:.75rem; color:#9ca3af; line-height:1.5;">${copy.popups.fordBody}</div>
              </div>
            `)
          )
          .addTo(map);
        fordEl.addEventListener("focus", () => fordMarker?.dispatchEvent(new MouseEvent("mouseover")));
        fordEl.addEventListener("blur", () => fordMarker?.dispatchEvent(new MouseEvent("mouseout")));
        fordEl.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            fordMapMarker.togglePopup();
          }
        });

        if (dtEl) {
          gsap.to(dtEl, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
          });
        }
        if (fordEl) {
          gsap.to(fordEl, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.15,
            ease: "back.out(1.7)",
          });
        }
        map.resize();
      });
    }).catch(() => {
      window.clearTimeout(mapLoadTimeout);
      if (!destroyed) setMapStatus("error");
    });

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(loadingFrame);
      window.clearTimeout(mapLoadTimeout);
      ctx.revert();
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
        <div ref={heroHeadRef} className="relative z-10 px-6 lg:px-[7vw] py-24 lg:py-32">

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
                className="loc-stat-card relative p-6 lg:p-8 border border-white/[.06] bg-white/[.02] backdrop-blur-sm"
                style={{ animation: "statGlow 6s ease-in-out infinite", animationDelay: `${i * 1.5}s` }}
              >
                {/* Gold top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold/60 via-gold to-gold/60" />

                <div className="flex items-baseline gap-1 mb-3">
                  <span className="loc-stat-num font-serif text-[clamp(2.2rem,4vw,3.6rem)] text-cream leading-none">
                    {stat.value}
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
          ║  2. MAP SECTION — interactive map in normal page flow      ║
          ╚══════════════════════════════════════════════════════════════╝ */}
      <div id="strategic-map" ref={mapWrapRef} className="relative bg-dark-900 scroll-mt-20">
        {/* Section Header — inside pinned wrapper */}
        <div ref={headRef} className="px-6 lg:px-[7vw] pt-6 pb-8">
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
            style={{ height: "clamp(360px, calc(100svh - 360px), 620px)" }}
            role="region"
            aria-label={copy.map.eyebrow}
            aria-busy={mapStatus === "loading"}
          />

          {mapStatus !== "ready" && (
            <div
              className="map-live-status absolute inset-0 z-10 flex items-center justify-center bg-dark-900/92 px-8 text-center"
              role="status"
              aria-live="polite"
            >
              <div className="max-w-[560px]">
                {mapStatus === "loading" ? (
                  <>
                    <span className="mx-auto mb-5 block h-10 w-10 animate-spin rounded-full border border-gold/25 border-t-gold" />
                    <p className="text-sm font-medium text-cream">{copy.map.loading}</p>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-2xl text-cream">{copy.map.unavailable}</p>
                    <p className="mt-4 text-sm leading-relaxed text-gray-300">{copy.map.fallback}</p>
                  </>
                )}
              </div>
            </div>
          )}

          <noscript>
            <style>{`.map-live-status { display: none !important; }`}</style>
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-dark-900 px-8 text-center">
              <div className="max-w-[560px]">
                <p className="font-serif text-2xl text-cream">{copy.map.unavailable}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">{copy.map.fallback}</p>
              </div>
            </div>
          </noscript>

          {/* Legend */}
          <div
            ref={legendRef}
            className="relative w-full border border-white/[.08] bg-dark-900/95 p-4 sm:absolute sm:bottom-6 sm:left-6 sm:w-auto sm:min-w-[200px] sm:bg-dark-900/90 sm:backdrop-blur-md"
          >
            <p className="text-[.6rem] tracking-[.2em] uppercase text-gold mb-3 font-medium">{copy.map.legendTitle}</p>
            <ul className="space-y-2.5">
              {copy.legend.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-white/30"
                    style={{ background: item.color }}
                  />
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

        {/* Location callouts */}
        <div ref={calloutsRef} className="grid gap-0 border-t border-white/[.04] px-6 pb-2 pt-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-[7vw] 2xl:grid-cols-6">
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


      <div className="relative bg-dark-900 px-6 py-[clamp(100px,12vw,160px)] lg:px-[7vw]">
        <div className="mx-auto mb-12 max-w-[1400px]">
          <p className="eyebrow mb-3">{copy.advantages.eyebrow}</p>
          <h3 className="max-w-[560px] font-serif text-[clamp(1.9rem,9vw,3rem)] leading-[1.08] text-cream">
            {copy.advantages.headingLead}{" "}
            <em className="italic text-gold">{copy.advantages.headingAccent}</em>{" "}
            {copy.advantages.headingTrail}
          </h3>
        </div>

        <div className="location-detail-grid mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {copy.callouts.map((item, i) => (
            <article
              key={item.num}
              className="location-detail-card overflow-hidden border border-white/[.08] bg-dark-800/55"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={PANEL_BG_IMAGES[i]}
                  alt=""
                  fill
                  className="object-cover opacity-70"
                  sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />
                <span className="absolute bottom-4 left-5 font-serif text-5xl leading-none text-gold/80">
                  {item.num}
                </span>
              </div>

              <div className="p-6">
                <p className="mb-3 text-[.65rem] uppercase tracking-[.2em] text-gold/75">
                  {item.title}
                </p>
                <h4 className="mb-4 font-serif text-[1.65rem] leading-snug text-cream">
                  {item.heading}
                </h4>
                <p className="text-sm leading-relaxed text-gray-300">{item.text}</p>
                <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/[.08] pt-4">
                  <strong className="font-serif text-xl text-cream">{item.metric}</strong>
                  <span className="max-w-[150px] text-right text-xs leading-relaxed text-gray-400">
                    {item.metricLabel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
