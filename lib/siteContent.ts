import { getBrand, parkShortName } from "@/lib/brand";
import type { Language } from "@/lib/i18n";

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

export function getHeroStats(language: Language) {
  return language === "es"
    ? [
        { value: 467, label: "ha plan maestro" },
        { value: 168, label: "ha en operación" },
        { value: 30, label: "MVA de capacidad" },
        { value: 1, label: "km al intermodal" },
      ]
    : [...heroStats];
}

export function getAboutItems(language: Language) {
  if (language === "en") return [...aboutItems];

  const brand = getBrand(language);

  return [
    {
      num: "01",
      title: "Nace del crecimiento industrial de Hermosillo",
      text:
        `${brand.shortName} surge del crecimiento industrial de Hermosillo, primero impulsado por el sector automotriz y la red de proveedores de Ford. Hoy su alcance va mucho más allá de ese origen y posiciona al parque como una plataforma ideal para logística, distribución, manufactura y una amplia variedad de operaciones industriales.`,
      img: "/reference-frames/industrial-spanish.jpg",
      alt: `${brand.shortName} naves industriales`,
    },
    {
      num: "02",
      title: "Respaldado por un grupo desarrollador con trayectoria",
      text:
        "El fideicomiso FAMFE MAKY, respaldado por la familia Félix Escalante, Grupo Mazón y Kyrco, integró grandes reservas territoriales al sureste de Hermosillo para estructurar un plan integral con componentes industriales, residenciales y de servicios.",
      img: "/reference-frames/residential.jpg",
      alt: "Contexto urbano de Hermosillo",
    },
    {
      num: "03",
      title: "Evoluciona hacia un perfil industrial diversificado",
      text:
        "Lo que comenzó como una base de proveedores automotrices hoy también responde a manufactura, logística, almacenamiento, distribución y futuras operaciones ligadas al intermodal, con infraestructura ya instalada y espacio para crecer.",
      img: "/reference-frames/phase-2.jpg",
      alt: `Expansión de ${brand.shortName}`,
    },
    {
      num: "04",
      title: "Una visión de crecimiento diversificado",
      text:
        `${brand.shortName} está preparado para crecer a largo plazo y recibir no solo proveedores automotrices, sino también operadores logísticos, centros de distribución, cumplimiento de e-commerce y servicios industriales que eleven el valor del parque para cada usuario.`,
      img: "/reference-frames/industrial-english.jpg",
      alt: `Visión de crecimiento de ${brand.shortName}`,
    },
  ];
}

export function getInfrastructureItems(language: Language) {
  return language === "es"
    ? [
        { title: "Subestación de 30 MVA", sub: "Soporte eléctrico dedicado para usuarios industriales y logísticos" },
        { title: "Media y Alta Tensión", sub: "Capacidad energética para operaciones exigentes" },
        { title: "Gas Natural", sub: "Disponibilidad de red industrial" },
        { title: "Agua y Drenaje", sub: "Redes a pie de lote" },
        { title: "Fibra Óptica", sub: "Conectividad para manufactura, logística y fulfillment" },
        { title: "Vialidades Pesadas", sub: "Circulación interna preparada para tráfico de carga y distribución" },
        { title: "Acceso Ferroviario", sub: "Infraestructura alineada con operaciones multimodales" },
        { title: "Instalaciones Subterráneas", sub: "Despliegue ordenado de servicios industriales" },
      ]
    : [...infrastructureItems];
}

export function getAvailableLots(language: Language) {
  return language === "es"
    ? [
        {
          tag: "Disponible",
          area: "8,440 m\u00B2",
          sub: "Ideal para proveedores especializados o usuarios industriales compactos.",
          img: "/reference-frames/phase-2.jpg",
          featured: false,
        },
        {
          tag: "Destacado",
          area: "25,000 m\u00B2",
          sub: "Adecuado para almacenamiento, ensamble u operaciones de distribución regional.",
          img: "/reference-frames/industrial-spanish.jpg",
          featured: true,
        },
        {
          tag: "Disponible",
          area: "34,850 m\u00B2",
          sub: "Conveniente para hubs logísticos, fulfillment y manufactura ligera.",
          img: "/reference-frames/industrial-english.jpg",
          featured: false,
        },
        {
          tag: "Estratégico",
          area: "100,000 m\u00B2",
          sub: "Superficie de gran formato para operaciones campus y expansión por etapas.",
          img: "/reference-frames/phase-2.jpg",
          featured: false,
        },
      ]
    : [...availableLots];
}

export function getContactHighlights(language: Language) {
  return language === "es"
    ? [
        { label: "Ubicación", value: "Hermosillo, Sonora, México" },
        { label: "Enfoque", value: "Manufactura, logística y distribución" },
        { label: "Visitas", value: "Disponibles con cita previa" },
        { label: "Estatus", value: "Información general pendiente de aprobación final" },
      ]
    : [...contactHighlights];
}
