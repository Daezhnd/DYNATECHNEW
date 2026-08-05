import { getBrand, parkShortName } from "@/lib/brand";
import { aboutDroneFrames } from "@/lib/droneFrames";
import { referenceMaterial } from "@/lib/referenceMaterial";
import type { Language } from "@/lib/i18n";

export const heroStats = [
  { value: 467, label: "ha Master Planned" },
  { value: 168, label: "ha Operating Today" },
  { value: 30, label: "MVA Power Capacity" },
  { value: 1, label: "km to intermodal rail terminal" },
] as const;

export const aboutItems = [
  {
    num: "01",
    title: "Origin of the Park",
    text:
      `${parkShortName} emerged as part of Hermosillo's industrial growth, initially driven by the automotive sector and the development of suppliers for Ford in the southeast industrial corridor.`,
    img: aboutDroneFrames[0],
    alt: `${parkShortName} industrial buildings`,
  },
  {
    num: "02",
    title: "Development Group",
    text:
      "The FAMFE MAKY trust, backed by the families Félix Escalante, Mazón and Kyriakis, assembled major land reserves in southeast Hermosillo to shape an integrated plan with industrial, residential and service components.",
    img: aboutDroneFrames[1],
    alt: "Hermosillo urban context",
  },
  {
    num: "03",
    title: "Evolution of the Industrial Profile",
    text:
      "What began with an automotive supplier profile now also supports manufacturing, logistics, warehousing, distribution and other industrial operations with infrastructure already in place and room to scale.",
    img: aboutDroneFrames[2],
    alt: `${parkShortName} phase expansion`,
  },
  {
    num: "04",
    title: "Vision for Diversified Growth",
    text:
      `${parkShortName} is planned for long-term diversified growth, attracting new industries, regional operators and future investment without depending on a single sector.`,
    img: aboutDroneFrames[3],
    alt: `${parkShortName} growth vision`,
  },
  {
    num: "05",
    title: "Specific Connection Advantages for Ford Suppliers",
    text:
      "Its proximity to the Ford Hermosillo plant is reinforced by direct road tunnels connecting the park to the plant. Tier 1 suppliers use this connection for direct deliveries to Ford, while Tier 2 companies supply Tier 1 operators within the automotive chain.",
    img: aboutDroneFrames[4],
    alt: `${parkShortName} supplier connectivity`,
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
    title: "Automotive Strength",
    text:
      "As the designated park for Ford's key suppliers, Dynatech Sur includes direct road tunnels to the Ford plant, supporting Just-in-Sequence (JIS) deliveries by Tier 1 suppliers while optimizing transit times and space planning.",
    icon: "fa-gears",
  },
  {
    num: "03",
    title: "Logistics Strength",
    text:
      "The presence of logistics-oriented companies, including Amazon, reinforces the park's value as a distribution and fulfillment location.",
    icon: "fa-truck-fast",
  },
  {
    num: "04",
    title: "Strategic Connectivity",
    text:
      "The park benefits from road, rail and industrial infrastructure that enhances access to regional and international markets.",
    icon: "fa-route",
  },
  {
    num: "05",
    title: "Expansion Capacity",
    text:
      "Large land reserves allow scalable development for future industrial and logistics projects.",
    icon: "fa-expand",
  },
  {
    num: "06",
    title: "Industrial-Grade Infrastructure",
    text:
      "Dedicated power, medium- and high-voltage service, water and sewer networks, natural gas, dual-redundant fiber connectivity and heavy-duty roads support demanding industrial operations.",
    icon: "fa-bolt",
  },
] as const;

export const visionText =
  `${parkShortName} offers strong logistics potential through its industrial location, road connectivity, rail proximity and access to regional distribution networks. This makes the park attractive not only for manufacturing suppliers, but also for warehousing, distribution centers, e-commerce and logistics-driven operations.`;

export const logisticsHighlights = [
  { title: "Fit for Logistics & Distribution", sub: "Infrastructure and land profile designed for warehousing, distribution and freight-oriented operations" },
  { title: "Amazon as Trusted Reference", sub: "The presence of Amazon reinforces operational confidence and the park's logistics credentials" },
  { title: "E-Commerce, Fulfillment & Warehousing", sub: "Well positioned for storage, fulfillment flows and regional e-commerce operations" },
  { title: "Regional Market Connectivity", sub: "Strong road access links the park with northern Mexico markets and cross-border routes" },
  { title: "Rail & Intermodal Integration", sub: "Rail proximity and intermodal infrastructure strengthen multimodal freight strategies" },
] as const;

export function getWhyDynatechCards(language: Language) {
  if (language === "en") return [...whyDynatechCards];

  return [
    {
      num: "01",
      title: "Perfil industrial diversificado",
      text:
        "Dynatech Sur no se limita a operaciones automotrices. Está diseñado para soportar múltiples industrias, incluyendo logística, distribución, manufactura ligera, industria pesada y operaciones regionales de cadena de suministro.",
      icon: "fa-industry",
    },
    {
      num: "02",
      title: "Fortaleza automotriz",
      text:
        "Como parque designado para proveedores clave de Ford, Dynatech Sur cuenta con túneles viales directos a la planta, facilitando entregas Justo en Secuencia (JIS) por parte de proveedores Tier 1 y optimizando tiempos y espacios operativos.",
      icon: "fa-gears",
    },
    {
      num: "03",
      title: "Fortaleza logística",
      text:
        "La presencia de empresas orientadas a la logística, incluyendo Amazon, refuerza el valor del parque como ubicación para distribución y fulfillment.",
      icon: "fa-truck-fast",
    },
    {
      num: "04",
      title: "Conectividad estratégica",
      text:
        "El parque se beneficia de infraestructura carretera, ferroviaria e industrial que mejora el acceso a mercados regionales e internacionales.",
      icon: "fa-route",
    },
    {
      num: "05",
      title: "Capacidad de expansión",
      text:
        "Las amplias reservas territoriales permiten un desarrollo escalable para futuros proyectos industriales y logísticos.",
      icon: "fa-expand",
    },
    {
      num: "06",
      title: "Infraestructura de grado industrial",
      text:
        "Energía dedicada, media y alta tensión, redes de agua y drenaje, gas natural, fibra óptica con doble redundancia y vialidades para carga pesada respaldan operaciones industriales exigentes.",
      icon: "fa-bolt",
    },
  ];
}

export function getVisionText(language: Language) {
  return language === "es"
    ? "Dynatech Sur ofrece un fuerte potencial logístico gracias a su ubicación industrial, conectividad carretera, cercanía ferroviaria y acceso a redes regionales de distribución. Esto hace al parque atractivo no solo para proveedores de manufactura, sino también para almacenamiento, centros de distribución, e-commerce y operaciones impulsadas por logística."
    : visionText;
}

export function getLogisticsHighlights(language: Language) {
  return language === "es"
    ? [
        { title: "Perfil apto para logística y distribución", sub: "Infraestructura y perfil de tierra diseñados para almacenamiento, distribución y operaciones orientadas a carga" },
        { title: "Amazon como referencia de confianza", sub: "La presencia de Amazon refuerza la confianza operativa y las capacidades logísticas del parque" },
        { title: "Potencial para e-commerce, fulfillment y almacenamiento", sub: "Bien posicionado para almacenamiento, flujos de fulfillment y operaciones regionales de e-commerce" },
        { title: "Conectividad regional hacia otros mercados", sub: "La conectividad carretera vincula al parque con mercados del norte de México y rutas transfronterizas" },
        { title: "Integración con infraestructura ferroviaria e intermodal", sub: "La cercanía ferroviaria y la infraestructura intermodal fortalecen estrategias multimodales de carga" },
      ]
    : [...logisticsHighlights];
}

export const intermodalFeatures = [
  { title: "Intermodal Station Proximity", sub: "Located approximately 1 kilometer from the intermodal railroad station", icon: "fa-location-dot" },
  { title: "Freight Operations Value", sub: "Adds strategic value for companies that require multimodal freight movement", icon: "fa-train" },
  { title: "Import / Export Potential", sub: "Supports cross-border trade programs and international cargo movement", icon: "fa-ship" },
  { title: "Regional & National Distribution", sub: "Strengthens access to domestic and nationwide distribution networks", icon: "fa-truck-moving" },
  { title: "Logistics Profile Complement", sub: "Reinforces the park's broader logistics and industrial positioning", icon: "fa-boxes-stacked" },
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
    src: "/logos/faurecia.png",
    alt: "Faurecia logo",
    sector: "Automotive supply",
  },
  {
    name: "Martinrea",
    src: "/logos/martinrea.svg",
    alt: "Martinrea logo",
    sector: "Metal forming",
  },
  {
    name: "FlexNGate",
    src: "/logos/flex-n-gate.svg",
    alt: "Flex-N-Gate logo",
    sector: "Automotive supply",
  },
  {
    name: "Grupo Antolin",
    label: "GRUPO ANTOLIN",
    sector: "Automotive supply",
  },
  {
    name: "Amazon",
    src: "/logos/amazon.svg",
    alt: "Amazon logo",
    sector: "Logistics & fulfillment",
  },
  {
    name: "Pisa",
    src: "/logos/pisa.png",
    alt: "Pisa logo",
    sector: "Industrial services",
  },
  {
    name: "Schnellecke",
    src: "/logos/schnellecke.png",
    alt: "Schnellecke logo",
    sector: "Logistics services",
  },
  {
    name: "IACNA",
    src: "/logos/iac-group.png",
    alt: "IACNA logo",
    sector: "Manufacturing",
  },
  {
    name: "Kuster",
    label: "KUSTER",
    sector: "Industrial manufacturing",
  },
  {
    name: "Supplier's City",
    label: "SUPPLIER'S CITY",
    sector: "Industrial services",
  },
] as const;

export function getIntermodalFeatures(language: Language) {
  return language === "es"
    ? [
        { title: "Cercanía de la estación intermodal", sub: "Ubicada aproximadamente a 1 kilómetro de la estación ferroviaria intermodal", icon: "fa-location-dot" },
        { title: "Valor para operaciones de carga", sub: "Agrega valor estratégico para empresas que requieren movimiento multimodal de mercancías", icon: "fa-train" },
        { title: "Potencial para importación / exportación", sub: "Favorece programas de comercio exterior y movimiento internacional de carga", icon: "fa-ship" },
        { title: "Ventajas para distribución regional y nacional", sub: "Fortalece el alcance hacia redes de distribución domésticas y nacionales", icon: "fa-truck-moving" },
        { title: "Complemento al perfil logístico del parque", sub: "Refuerza el posicionamiento logístico e industrial integral del parque", icon: "fa-boxes-stacked" },
      ]
    : [...intermodalFeatures];
}

export const infrastructureItems = [
  { title: "Electric Substation | 30 MVA", sub: "Dedicated power capacity for manufacturing, warehousing and logistics operations" },
  { title: "Medium & High Voltage Power", sub: "250 kVA/ha allocation, with medium-voltage service and 115 kV high-voltage infrastructure" },
  { title: "Water & Sewer", sub: "0.6 L/s/ha potable-water allocation and 8-inch sanitary drainage" },
  { title: "Natural Gas", sub: "Available in Phase 1, with feasibility to extend service to Phases 2 and 3" },
  { title: "Fiber Optics", sub: "Dual-redundant connectivity for manufacturing, logistics and fulfillment" },
  { title: "Heavy-Duty Roads", sub: "Internal circulation designed for freight, truck traffic and distribution flows" },
  { title: "Rail-Related Infrastructure", sub: "Industrial support aligned with rail and multimodal freight movement" },
  { title: "Underground Utilities", sub: "Underground service deployment, including fiber-optic infrastructure" },
] as const;

export const availableLots = [
  {
    tag: "Available",
    area: "8,440 m\u00B2",
    sub: "Ideal for specialized suppliers or compact industrial users.",
    img: referenceMaterial.land.lot8440,
    featured: false,
  },
  {
    tag: "Featured",
    area: "25,000 m\u00B2",
    sub: "Fit for warehousing, assembly or regional distribution operations.",
    img: referenceMaterial.land.lot25000,
    featured: true,
  },
  {
    tag: "Available",
    area: "34,850 m\u00B2",
    sub: "Suitable for logistics hubs, fulfillment and light manufacturing.",
    img: referenceMaterial.land.lot34850,
    featured: false,
  },
  {
    tag: "Strategic",
    area: "100,000 m\u00B2",
    sub: "Large-format land for campus operations and phased expansion.",
    img: referenceMaterial.land.lot100000,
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
    title: "Logistics",
    text:
      "Road connectivity, rail-related infrastructure and intermodal proximity position the park for logistics-driven operations.",
  },
  {
    num: "03",
    title: "Distribution",
    text:
      "Regional and cross-border connectivity support distribution models serving northern Mexico and export-oriented supply chains.",
  },
  {
    num: "04",
    title: "Warehousing",
    text:
      "Available land and infrastructure support storage, fulfillment and build-to-suit warehousing requirements at multiple scales.",
  },
  {
    num: "05",
    title: "Cross-Border Trade Support",
    text:
      "Hermosillo links northern Mexico manufacturing with US-bound trade flows, regional distribution and port-connected logistics strategies.",
  },
  {
    num: "06",
    title: "Long-Term Expansion",
    text:
      "The broader master plan gives occupiers room to launch, grow and add future capacity without leaving the same industrial ecosystem.",
  },
] as const;

export const contactHighlights = [
  { label: "Location", value: "Hermosillo, Sonora, Mexico" },
  { label: "Focus", value: "Manufacturing, logistics and distribution" },
  { label: "Site Visits", value: "Available by appointment" },
  { label: "Documentation", value: "Shared upon request" },
] as const;

export function getHeroStats(language: Language) {
  return language === "es"
    ? [
        { value: 467, label: "ha plan maestro" },
        { value: 168, label: "ha en operación" },
        { value: 30, label: "MVA de capacidad" },
        { value: 1, label: "km a la terminal ferroviaria intermodal" },
      ]
    : [...heroStats];
}

export function getAboutItems(language: Language) {
  if (language === "en") return [...aboutItems];

  const brand = getBrand(language);

  return [
    {
      num: "01",
      title: "Origen del parque",
      text:
        `${brand.shortName} surge como parte del crecimiento industrial de Hermosillo, impulsado inicialmente por el sector automotriz y el desarrollo de proveedores para Ford en el corredor industrial del sureste.`,
      img: aboutDroneFrames[0],
      alt: `${brand.shortName} naves industriales`,
    },
    {
      num: "02",
      title: "Grupo desarrollador",
      text:
        "El fideicomiso FAMFE MAKY, respaldado por las familias Félix Escalante, Mazón y Kyriakis, integró grandes reservas territoriales al sureste de Hermosillo para estructurar un plan integral con componentes industriales, residenciales y de servicios.",
      img: aboutDroneFrames[1],
      alt: "Contexto urbano de Hermosillo",
    },
    {
      num: "03",
      title: "Evolución del perfil industrial",
      text:
        "Lo que comenzó con un perfil enfocado en proveedores automotrices hoy también responde a manufactura, logística, almacenamiento, distribución y otros usos industriales, con infraestructura instalada y espacio para crecer.",
      img: aboutDroneFrames[2],
      alt: `Expansión de ${brand.shortName}`,
    },
    {
      num: "04",
      title: "Visión de crecimiento diversificado",
      text:
        `${brand.shortName} está planteado para crecer en el largo plazo, atrayendo nuevas industrias, operadores regionales e inversión futura sin depender de un solo sector.`,
      img: aboutDroneFrames[3],
      alt: `Visión de crecimiento de ${brand.shortName}`,
    },
    {
      num: "05",
      title: "Facilidades de conexión para proveedores Ford",
      text:
        "Su cercanía con la Planta Ford Hermosillo se complementa con túneles viales que conectan directamente el parque con la planta. Los proveedores Tier 1 utilizan esta conexión para entregar directamente a Ford, mientras que los Tier 2 abastecen a las empresas Tier 1 de la cadena automotriz.",
      img: aboutDroneFrames[4],
      alt: `Conectividad de proveedores de ${brand.shortName}`,
    },
  ];
}

export function getInfrastructureItems(language: Language) {
  return language === "es"
    ? [
        { title: "Subestación eléctrica | 30 MVA", sub: "Capacidad eléctrica dedicada para manufactura, almacenamiento y logística" },
        { title: "Media y Alta Tensión", sub: "Dotación de 250 kVA/ha, servicio de media tensión e infraestructura de alta tensión de 115 kV" },
        { title: "Agua y Drenaje", sub: "Dotación de agua potable de 0.6 L/s/ha y drenaje sanitario de 8 pulgadas" },
        { title: "Gas Natural", sub: "Disponible en Fase 1, con factibilidad de extender el servicio a Fases 2 y 3" },
        { title: "Fibra Óptica", sub: "Conectividad con doble redundancia para manufactura, logística y fulfillment" },
        { title: "Vialidades Pesadas", sub: "Circulación interna diseñada para tráfico de carga, camiones y distribución" },
        { title: "Infraestructura Ferroviaria", sub: "Soporte industrial alineado con operación ferroviaria y multimodal" },
        { title: "Instalaciones Subterráneas", sub: "Despliegue subterráneo de servicios, incluyendo infraestructura de fibra óptica" },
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
          img: referenceMaterial.land.lot8440,
          featured: false,
        },
        {
          tag: "Destacado",
          area: "25,000 m\u00B2",
          sub: "Adecuado para almacenamiento, ensamble u operaciones de distribución regional.",
          img: referenceMaterial.land.lot25000,
          featured: true,
        },
        {
          tag: "Disponible",
          area: "34,850 m\u00B2",
          sub: "Conveniente para hubs logísticos, fulfillment y manufactura ligera.",
          img: referenceMaterial.land.lot34850,
          featured: false,
        },
        {
          tag: "Estratégico",
          area: "100,000 m\u00B2",
          sub: "Superficie de gran formato para operaciones campus y expansión por etapas.",
          img: referenceMaterial.land.lot100000,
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
        { label: "Documentación", value: "Se comparte bajo solicitud" },
      ]
    : [...contactHighlights];
}

export function getInvestmentCards(language: Language) {
  return language === "es"
    ? [
        {
          num: "01",
          title: "Manufactura",
          text:
            "Infraestructura, mano de obra y cercanía con cadenas de suministro para operaciones productivas en el norte de México.",
        },
        {
          num: "02",
          title: "Logística",
          text:
            "La conectividad carretera, la infraestructura ferroviaria y la cercanía intermodal posicionan al parque para operaciones impulsadas por logística.",
        },
        {
          num: "03",
          title: "Distribución",
          text:
            "La conectividad regional y transfronteriza favorece modelos de distribución para el norte de México y cadenas de suministro orientadas a exportación.",
        },
        {
          num: "04",
          title: "Almacenamiento",
          text:
            "La tierra disponible y la infraestructura instalada respaldan requerimientos de almacenamiento, fulfillment y proyectos build-to-suit en distintas escalas.",
        },
        {
          num: "05",
          title: "Soporte a comercio transfronterizo",
          text:
            "Hermosillo conecta manufactura del norte de México con flujos comerciales hacia Estados Unidos, distribución regional y estrategias logísticas vinculadas a puertos.",
        },
        {
          num: "06",
          title: "Expansión de largo plazo",
          text:
            "El plan maestro integral permite iniciar, crecer y sumar capacidad futura dentro del mismo ecosistema industrial.",
        },
      ]
    : [...investmentCards];
}
