import type { PlateVariant } from "@/lib/projects";

/**
 * All Aurel page copy lives here so the words and the media slots can be
 * changed without touching presentation code. Media still points at the
 * portfolio's coded plates until the project photographs are supplied.
 */
export const aurelNav = [
  { label: "The machine", href: "#machine" },
  { label: "In use", href: "#use" },
  { label: "Materials", href: "#materials" },
  { label: "Contact", href: "#contact" },
] as const;

export const aurelSpecs = [
  { label: "Espresso machine", value: "Made for daily use" },
  { label: "Group heads", value: "Two" },
  { label: "Width", value: "75 cm" },
] as const;

export type AurelMediaKey =
  | "hero"
  | "counter"
  | "materials-intro"
  | "at-home"
  | "group-heads"
  | "portafilters"
  | "gauges"
  | "steam-wands"
  | "cup-warmer"
  | "beans"
  | "preparation"
  | "pour"
  | "cup"
  | "steel"
  | "walnut"
  | "chrome";

type AurelMedia =
  | {
      variant: PlateVariant;
      alt: string;
      src?: never;
    }
  | {
      src: string;
      alt: string;
      variant?: never;
    };

export const aurelMedia: Record<AurelMediaKey, AurelMedia> = {
  hero: {
    variant: "aurel-cover",
    alt: "Aurel espresso machine in brushed steel and walnut on a kitchen counter",
  },
  counter: {
    variant: "aurel-details",
    alt: "Group heads, gauges and controls within reach at the counter",
  },
  "materials-intro": {
    variant: "aurel-materials",
    alt: "Brushed steel and walnut, made for daily use",
  },
  "at-home": {
    variant: "aurel-home",
    alt: "Aurel espresso machine at home on the kitchen counter",
  },
  "group-heads": {
    variant: "aurel-details",
    alt: "Espresso machine group head detail",
  },
  portafilters: {
    variant: "aurel-details",
    alt: "Walnut portafilter handles locked into chrome group heads",
  },
  gauges: {
    variant: "aurel-details",
    alt: "Round pressure gauges on the working face of the machine",
  },
  "steam-wands": {
    variant: "aurel-details",
    alt: "Chrome steam wand fittings on the Aurel espresso machine",
  },
  "cup-warmer": {
    variant: "aurel-details",
    alt: "Steel cup warmer across the top of the espresso machine",
  },
  beans: {
    variant: "aurel-in-use",
    alt: "Fresh roasted coffee beans in a scoop",
  },
  preparation: {
    variant: "aurel-in-use",
    alt: "A barista preparing espresso at a machine",
  },
  pour: {
    variant: "aurel-in-use",
    alt: "Espresso pouring into a cup",
  },
  cup: {
    variant: "aurel-in-use",
    alt: "A cup of coffee on a table",
  },
  steel: {
    src: "/assets/aurel/brushed-steel.jpg",
    alt: "Brushed steel finish on the machine body and work surfaces",
  },
  walnut: {
    variant: "aurel-materials",
    alt: "Walnut handles where the hands meet the machine",
  },
  chrome: {
    variant: "aurel-materials",
    alt: "Polished chrome on group heads, gauges and wand fittings",
  },
};

export const aurelCards = [
  {
    label: "At the counter",
    copy: "Group heads, gauges, and controls within reach.",
    media: "counter" as const,
  },
  {
    label: "Materials",
    copy: "Brushed steel and walnut, made for daily use.",
    media: "materials-intro" as const,
  },
  {
    label: "At home",
    copy: "Made for daily use.",
    media: "at-home" as const,
  },
];

export const aurelParts = [
  {
    number: "01",
    title: "Group heads",
    body: "Two chrome group heads sit at the centre of the working face, where the portafilters lock in.",
    media: "group-heads" as const,
  },
  {
    number: "02",
    title: "Portafilters",
    body: "Walnut handles lock into the chrome group heads, where your hands meet the machine.",
    media: "portafilters" as const,
  },
  {
    number: "03",
    title: "Pressure gauges",
    body: "Round gauges sit above the groups, readable from the counter.",
    media: "gauges" as const,
  },
  {
    number: "04",
    title: "Steam wands",
    body: "Chrome wands sit at either end of the working face, ready for milk.",
    media: "steam-wands" as const,
  },
  {
    number: "05",
    title: "Cup warmer",
    body: "A brushed steel surface across the top keeps cups ready for the next pull.",
    media: "cup-warmer" as const,
  },
];

export const aurelInUse = [
  { label: "Beans", copy: "Fresh roasted coffee beans in a scoop.", media: "beans" as const },
  {
    label: "Preparation",
    copy: "A barista preparing espresso at a machine.",
    media: "preparation" as const,
  },
  { label: "The pour", copy: "Espresso pouring into a cup.", media: "pour" as const },
  { label: "The cup", copy: "A cup of coffee on a table.", media: "cup" as const },
];

export const aurelMaterials = [
  {
    title: "Brushed steel.",
    copy: "A durable finish for the body and work surfaces.",
    media: "steel" as const,
  },
  {
    title: "Walnut handles.",
    copy: "A natural grip where your hands meet the machine.",
    media: "walnut" as const,
  },
  {
    title: "Chrome details.",
    copy: "Polished metal on the group heads, gauges, and wand fittings.",
    media: "chrome" as const,
  },
];
