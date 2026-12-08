"use client";

import { motion, useReducedMotion } from "motion/react";
import { useSound } from "@/components/audio/sound-provider";

type Bar = {
  /** ScaleY keyframes for the playing state. */
  frames: number[];
  /** Static height used when reduced motion is requested. */
  rest: number;
  duration: number;
  delay: number;
};

const BARS: Bar[] = [
  { frames: [0.3, 0.72, 0.44, 0.88, 0.3], rest: 0.5, duration: 1.25, delay: 0 },
  { frames: [0.55, 1, 0.64, 0.84, 0.55], rest: 0.78, duration: 1.6, delay: 0.12 },
  { frames: [0.38, 0.95, 0.5, 0.76, 0.38], rest: 0.62, duration: 1.05, delay: 0.28 },
  { frames: [0.64, 0.9, 0.38, 1, 0.64], rest: 0.7, duration: 1.4, delay: 0.05 },
  { frames: [0.32, 0.8, 0.56, 0.94, 0.32], rest: 0.46, duration: 1.75, delay: 0.22 },
];

const OFF_SCALE = 0.18;

/**
 * A tiny equalizer that doubles as the sound switch. The bars only move while
 * audio is actually running. When sound is enabled but the browser is still
 * waiting for a gesture, the bars hold still at their resting heights so the
 * animation never claims playback that isn't happening.
 */
export function SoundToggle() {
  const { enabled, active, pending, toggle } = useSound();
  const reduce = useReducedMotion();
  const playing = enabled && active;
  const waiting = enabled && !active;

  return (
    <button
      type="button"
      data-sound-control
      data-state={!enabled ? "off" : playing ? "on" : "waiting"}
      role="switch"
      aria-checked={enabled}
      aria-label="Ambient sound"
      aria-describedby={waiting ? "sound-waiting-hint" : undefined}
      aria-busy={pending || undefined}
      onClick={toggle}
      className="group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-ink transition-opacity duration-300 hover:opacity-70"
    >
      <span
        aria-hidden="true"
        className="flex h-[18px] items-center gap-[3px] transition-transform duration-500 ease-out group-hover:scale-y-110"
      >
        {BARS.map((bar, index) => (
          <motion.span
            key={index}
            initial={{ scaleY: OFF_SCALE }}
            className="block h-[18px] w-[1.5px] rounded-full bg-current"
            animate={
              !enabled
                ? { scaleY: OFF_SCALE }
                : playing && !reduce
                  ? { scaleY: bar.frames }
                  : { scaleY: bar.rest }
            }
            transition={
              playing && !reduce
                ? {
                    duration: bar.duration,
                    delay: bar.delay,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }
                : {
                    duration: reduce ? 0 : 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
          />
        ))}
      </span>
      {waiting ? (
        <span id="sound-waiting-hint" className="sr-only">
          Audio starts on your first interaction.
        </span>
      ) : null}
    </button>
  );
}
