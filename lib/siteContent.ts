import { parkShortName } from "@/lib/brand";

export const heroStats = [
  { value: 467, label: "ha Master Planned" },
  { value: 168, label: "ha Operating Today" },
  { value: 30, label: "MVA Power Capacity" },
  { value: 1, label: "km to Intermodal" },
] as const;

export const aboutItems = [
  {
    num: "01",
    title: "Born from Hermosillo's industrial growth",
    text:
      `${parkShortName} emerged from Hermosillo's industrial growth, initially driven by the automotive sector and Ford's supplier network. Today, its purpose extends well beyond that origin, positioning the park as an ideal platform for logistics, distribution, manufacturing and a wide range of industrial operations.`,
    img: "/reference-frames/industrial-spanish.jpg",
    alt: `${parkShortName} industrial buildings`,
  },
  {
    num: "02",
    title: "Backed by a proven development group",
    text:
      "The FAMFE MAKY trust, backed by the Felix Escalante family, Grupo Mazon and Kyrco, assembled major land reserves in southeast Hermosillo to shape an integrated plan with industrial, residential and service components.",
    img: "/reference-frames/residential.jpg",
    alt: "Hermosillo urban context",
  },
  {
    num: "03",
    title: "Evolving toward a diversified industrial profile",
    text:
      "What started as an automotive supplier base now supports manufacturing, logistics, warehousing, distribution and future intermodal-driven operations with infrastructure already in place and room to scale.",
    img: "/reference-frames/phase-2.jpg",
    alt: `${parkShortName} phase expansion`,
  },
  {
    num: "04",
    title: "A vision for diversified growth",
    text:
      `${parkShortName} is positioned for long-term diversified growth, welcoming not only automotive suppliers but logistics operators, distribution centers, e-commerce fulfillment and industrial services that strengthen the park's value for every user.`,
    img: "/reference-frames/industrial-english.jpg",
    alt: `${parkShortName} growth vision`,
  },
] as const;

export const whyDynatechCards = [
  {
    num: "01",
    title: "Diversified Industrial Profile",
    text:
      `${parkShortName} is not limited to automotive operations. It is designed to support multiple industries including logistics, distribution, light manufacturing, heavy industry and regional supply chain operations.`,
    icon: "fa-industry",
  },
  {
    num: "02",
    title: "Logistics Strength",
    text:
      "The presence of logistics-oriented companies, including Amazon, reinforces the park's value as a distribution and fulfillment location.",
    icon: "fa-truck-fast",
  },
  {
    num: "03",
    title: "Strategic Connectivity",
    text:
      "The park benefits from road, rail and industrial infrastructure that enhances access to regional and international markets.",
    icon: "fa-route",
  },
  {
    num: "04",
    title: "Expansion Capacity",
    text:
      "Large land reserves allow scalable development for future industrial and logistics projects.",
    icon: "fa-expand",
  },
] as const;

export const visionText =
  `${parkShortName} offers strong logistics potential through its industrial location, road connectivity, rail proximity and access to regional distribution networks. This makes the park attractive not only for manufacturing suppliers, but also for warehousing, distribution centers, e-commerce and logistics-driven operations.`;

export const logisticsHighlights = [
  { title: "Logistics & Distribution Ready", sub: "Infrastructure designed for warehousing, fulfillment and distribution operations" },
  { title: "Amazon as Anchor Reference", sub: "Presence of Amazon reinforces confidence and logistics capability" },
  { title: "E-Commerce & Fulfillment Potential", sub: "Positioned for last-mile, regional fulfillment and e-commerce hubs" },
  { title: "Regional Connectivity", sub: "Access to domestic markets across northern Mexico and cross-border corridors" },
  { title: "Intermodal Integration", sub: "Rail and freight infrastructure aligned with multimodal supply chain strategies" },
] as const;

export const intermodalFeatures = [
  { title: "Proximity", sub: "Approximately 1 km from the intermodal station", icon: "fa-location-dot" },
  { title: "Freight Operations", sub: "Strategic value for companies requiring multimodal freight movement", icon: "fa-train" },
  { title: "Import / Export", sub: "Potential for cross-border trade and international cargo flows", icon: "fa-ship" },
  { title: "Regional Distribution", sub: "Enhances reach for domestic and national distribution networks", icon: "fa-truck-moving" },
  { title: "Logistics Profile", sub: "Complements the park's broader logistics and industrial positioning", icon: "fa-boxes-stacked" },
] as const;

export const ecosystemBrands = [
  {
    name: "Magna",
    src: "/logos/magna.svg",
    alt: "Magna logo",
    sector: "Automotive systems",
  },
  {
    name: "Faurecia",
    label: "FAURECIA",
    sector: "Mobility interiors",
  },
  {
    name: "Martinrea",
    src: "/logos/martinrea.svg",
    alt: "Martinrea logo",
    sector: "Metal forming",
  },
  {
    name: "Flex-N-Gate",
    src: "/logos/flex-n-gate.svg",
    alt: "Flex-N-Gate logo",
    sector: "Tier-1 manufacturing",
  },
  {
    name: "Antolin",
    label: "ANTOLIN",
    sector: "Interior systems",
  },
  {
    name: "Amazon",
    label: "AMAZON",
    sector: "Logistics & fulfillment",
  },
  {
    name: "PiSA",
    label: "PISA",
    sector: "Pharmaceutical operations",
  },
  {
    name: "Schnellecke",
    label: "SCHNELLECKE",
    sector: "Logistics services",
  },
  {
    name: "IAC Group",
    label: "IAC",
    sector: "Interior components",
  },
  {
    name: "Kuster",
    label: "KUSTER",
    sector: "Automotive components",
  },
] as const;

export const infrastructureItems = [
  { title: "30 MVA Substation", sub: "Dedicated electric support for industrial and logistics users" },
  { title: "Medium & High Voltage", sub: "Power readiness for demanding operations" },
  { title: "Natural Gas", sub: "Industrial-grade pipeline availability" },
  { title: "Water & Sewer", sub: "Utility networks at lot line" },
  { title: "Fiber Optics", sub: "Connectivity for manufacturing, logistics and fulfillment" },
  { title: "Heavy-Duty Roads", sub: "Internal circulation built for freight and distribution traffic" },
  { title: "Rail-Related Access", sub: "Infrastructure aligned with multimodal freight movement" },
  { title: "Underground Utilities", sub: "Ordered industrial infrastructure deployment" },
] as const;

export const availableLots = [
  {
    tag: "Available",
    area: "8,440 m\u00B2",
    sub: "Ideal for specialized suppliers or compact industrial users.",
    img: "/reference-frames/phase-2.jpg",
    featured: false,
  },
  {
    tag: "Featured",
    area: "25,000 m\u00B2",
    sub: "Fit for warehousing, assembly or regional distribution operations.",
    img: "/reference-frames/industrial-spanish.jpg",
    featured: true,
  },
  {
    tag: "Available",
    area: "34,850 m\u00B2",
    sub: "Suitable for logistics hubs, fulfillment and light manufacturing.",
    img: "/reference-frames/industrial-english.jpg",
    featured: false,
  },
  {
    tag: "Strategic",
    area: "100,000 m\u00B2",
    sub: "Large-format land for campus operations and phased expansion.",
    img: "/reference-frames/phase-2.jpg",
    featured: false,
  },
] as const;

export const investmentCards = [
  {
    num: "01",
    title: "Manufacturing",
    text:
      "Infrastructure, workforce and supply chain proximity for production-oriented operations in northern Mexico.",
  },
  {
    num: "02",
    title: "Logistics & Distribution",
    text:
      "Road connectivity, rail-related infrastructure and proximity to an intermodal node position the park for warehousing, fulfillment and distribution.",
  },
  {
    num: "03",
    title: "Warehousing & Fulfillment",
    text:
      "Available land and infrastructure support large-format storage, e-commerce fulfillment and regional supply chain operations.",
  },
  {
    num: "04",
    title: "Cross-Border Trade Support",
    text:
      "Hermosillo links northern Mexico manufacturing with US-bound trade flows, regional distribution and port-connected logistics strategies.",
  },
  {
    num: "05",
    title: "Long-Term Expansion",
    text:
      "The broader master plan gives occupiers room to launch, grow and add future capacity without leaving the same industrial ecosystem.",
  },
] as const;

export const contactHighlights = [
  { label: "Location", value: "Hermosillo, Sonora, Mexico" },
  { label: "Focus", value: "Manufacturing, logistics and distribution" },
  { label: "Site Visits", value: "Available by appointment" },
  { label: "Status", value: "General information pending final approval" },
] as const;
