export const heroStats = [
  { value: 467, label: "ha Master Planned" },
  { value: 168, label: "ha Operating Today" },
  { value: 30, label: "MVA Power Capacity" },
  { value: 1, label: "km to Intermodal" },
] as const;

export const aboutItems = [
  {
    num: "01",
    title: "Born from Hermosillo's automotive growth",
    text:
      "Dynatech Sur began in 2003 as part of the industrial expansion triggered by Ford's new vehicle program in Hermosillo, creating a location ready to receive suppliers and large-scale industrial users.",
    img: "/reference-frames/industrial-spanish.jpg",
    alt: "Dynatech Sur industrial buildings",
  },
  {
    num: "02",
    title: "Backed by a broader master-planned district",
    text:
      "The FAMFE MAKY trust, backed by the Felix Escalante family, Grupo Mazon and Kyrco, assembled major land reserves in southeast Hermosillo to shape an integrated plan with industrial, residential and service components.",
    img: "/reference-frames/residential.jpg",
    alt: "Hermosillo urban context",
  },
  {
    num: "03",
    title: "Now positioned for diversified operations",
    text:
      "What started as an automotive supplier base now supports manufacturing, logistics, warehousing, distribution and future intermodal-driven operations with infrastructure already in place and room to scale.",
    img: "/reference-frames/phase-2.jpg",
    alt: "Dynatech Sur phase expansion",
  },
] as const;

export const visionText =
  "Dynatech Sur has evolved into a diversified industrial and logistics platform where manufacturing, warehousing, distribution and future intermodal operations can scale inside a master planned district in Hermosillo.";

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
  { title: "30 MVA Substation", sub: "Dedicated support for industrial users" },
  { title: "Medium & High Voltage", sub: "Power readiness for demanding operations" },
  { title: "Natural Gas", sub: "Industrial-grade pipeline availability" },
  { title: "Water & Sewer", sub: "Utility networks at lot line" },
  { title: "Fiber Optics", sub: "Connectivity for manufacturing and logistics" },
  { title: "Heavy-Duty Roads", sub: "Internal circulation built for freight traffic" },
  { title: "Rail-Related Access", sub: "Infrastructure aligned with multimodal freight" },
  { title: "Underground Utilities", sub: "Ordered industrial infrastructure deployment" },
] as const;

export const availableLots = [
  {
    tag: "Available",
    area: "8,440 m²",
    sub: "Ideal for specialized suppliers or compact industrial users.",
    img: "/reference-frames/phase-2.jpg",
    featured: false,
  },
  {
    tag: "Featured",
    area: "25,000 m²",
    sub: "Fit for warehousing, assembly or regional distribution operations.",
    img: "/reference-frames/industrial-spanish.jpg",
    featured: true,
  },
  {
    tag: "Available",
    area: "34,850 m²",
    sub: "Suitable for logistics hubs, fulfillment and light manufacturing.",
    img: "/reference-frames/industrial-english.jpg",
    featured: false,
  },
  {
    tag: "Strategic",
    area: "100,000 m²",
    sub: "Large-format land for campus operations and phased expansion.",
    img: "/reference-frames/phase-2.jpg",
    featured: false,
  },
] as const;

export const investmentCards = [
  {
    num: "01",
    title: "Diversified Industrial Profile",
    text:
      "Dynatech Sur supports automotive suppliers, advanced manufacturing, warehousing, fulfillment and broader industrial operations.",
  },
  {
    num: "02",
    title: "Logistics Platform",
    text:
      "Road connectivity, rail-related infrastructure and proximity to an intermodal node expand the park's value beyond traditional factory users.",
  },
  {
    num: "03",
    title: "Scalable Land Reserves",
    text:
      "The broader master plan gives occupiers room to launch, grow and add future capacity without leaving the same industrial ecosystem.",
  },
  {
    num: "04",
    title: "Cross-Border Reach",
    text:
      "Hermosillo links northern Mexico manufacturing with US-bound trade flows, regional distribution and port-connected logistics strategies.",
  },
] as const;

export const contactHighlights = [
  { label: "Location", value: "Hermosillo, Sonora, Mexico" },
  { label: "Focus", value: "Manufacturing, logistics and distribution" },
  { label: "Site Visits", value: "Available by appointment" },
  { label: "Status", value: "General information pending final approval" },
] as const;
