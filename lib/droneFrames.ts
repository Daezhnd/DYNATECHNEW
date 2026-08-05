const droneFrames = {
  frame0262: "/reference-frames/drone/DJI_0262.webp",
  frame0316: "/reference-frames/drone/DJI_0316.webp",
  frame0506: "/reference-frames/drone/DJI_0506.webp",
  frame0509: "/reference-frames/drone/DJI_0509.webp",
  frame0671: "/reference-frames/drone/DJI_0671.webp",
  frame0676: "/reference-frames/drone/DJI_0676.webp",
  frame0680: "/reference-frames/drone/DJI_0680.webp",
  frame0727: "/reference-frames/drone/DJI_0727.webp",
  frame0746: "/reference-frames/drone/DJI_0746.webp",
  frame0754: "/reference-frames/drone/DJI_0754.webp",
  frame0812: "/reference-frames/drone/DJI_0812.webp",
  frame0816: "/reference-frames/drone/DJI_0816.webp",
  frame0822: "/reference-frames/drone/DJI_0822.webp",
} as const;

export const sectionDroneFrames = {
  hero: droneFrames.frame0822,
  infrastructure: droneFrames.frame0812,
  logisticsAmbient: droneFrames.frame0671,
  intermodal: droneFrames.frame0816,
  investment: droneFrames.frame0812,
  masterPlan: droneFrames.frame0746,
  vision: droneFrames.frame0509,
  contact: droneFrames.frame0754,
} as const;

export const aboutDroneFrames = [
  droneFrames.frame0262,
  droneFrames.frame0316,
  droneFrames.frame0506,
  droneFrames.frame0509,
  droneFrames.frame0671,
] as const;

export const availableLotDroneFrames = [
  droneFrames.frame0671,
  droneFrames.frame0676,
  droneFrames.frame0680,
  droneFrames.frame0727,
] as const;

export const locationPanelDroneFrames = [
  droneFrames.frame0746,
  droneFrames.frame0754,
  droneFrames.frame0812,
  droneFrames.frame0816,
  droneFrames.frame0822,
  droneFrames.frame0671,
] as const;

export const logisticsStatDroneFrames = [
  droneFrames.frame0262,
  droneFrames.frame0316,
  droneFrames.frame0506,
  droneFrames.frame0509,
] as const;

export const logisticsHighlightDroneFrames = [
  droneFrames.frame0676,
  droneFrames.frame0680,
  droneFrames.frame0727,
  droneFrames.frame0746,
  droneFrames.frame0754,
] as const;

export const intermodalFeatureDroneFrames = [
  droneFrames.frame0812,
  droneFrames.frame0816,
  droneFrames.frame0822,
  droneFrames.frame0262,
  droneFrames.frame0316,
] as const;

export const visionCardDroneFrames = {
  "01": droneFrames.frame0506,
  "02": droneFrames.frame0671,
  "03": droneFrames.frame0676,
  "04": droneFrames.frame0680,
  "05": droneFrames.frame0727,
  "06": droneFrames.frame0812,
} as const;
