const SYNODIC_MONTH = 29.53058867;
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

const PHASE_NAMES = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
] as const;

export type MoonPhase = {
  name: (typeof PHASE_NAMES)[number];
  illumination: number;
  fraction: number;
};

/**
 * Approximate lunar phase for the studio's footer instrument.
 * Accurate to within a few hours, which is all a signature needs to be.
 */
export function moonPhase(date: Date = new Date()): MoonPhase {
  const days = (date.getTime() - KNOWN_NEW_MOON) / 86_400_000;
  const age = ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const fraction = age / SYNODIC_MONTH;
  const illumination = Math.round(
    ((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100,
  );
  const index = Math.floor(fraction * 8 + 0.5) % 8;

  return { name: PHASE_NAMES[index], illumination, fraction };
}
