"use client";

import { useSound } from "@/components/audio/sound-provider";

/**
 * Deliberately quiet in the interface too: a small phase-like dot and two
 * stacked labels that slide past each other. No switch chrome.
 */
export function SoundToggle() {
  const { enabled, active, pending, toggle } = useSound();

  return (
    <button
      type="button"
      data-sound-control
      role="switch"
      aria-checked={enabled}
      aria-label="Ambient sound"
      aria-busy={pending || undefined}
      onClick={toggle}
      className="group inline-flex min-h-11 items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-ink transition-opacity duration-500 hover:opacity-70 sm:text-[12px] sm:tracking-[0.14em] lg:text-[13px]"
    >
      <span
        aria-hidden="true"
        className="relative flex h-[9px] w-[9px] shrink-0 items-center justify-center"
      >
        <span
          className={`absolute inset-0 rounded-full border border-current transition-[transform,opacity] duration-700 ease-out ${
            enabled ? "scale-100 opacity-45" : "scale-75 opacity-25"
          }`}
        />
        <span
          className={`h-[3px] w-[3px] rounded-full bg-current transition-[transform,opacity] duration-700 ease-out ${
            active ? "sound-dot scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        />
      </span>

      <span
        aria-hidden="true"
        className="relative grid overflow-hidden leading-none"
      >
        <span
          className={`col-start-1 row-start-1 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            enabled
              ? "-translate-y-[120%] opacity-0"
              : "translate-y-0 opacity-100"
          }`}
        >
          Sound off
        </span>
        <span
          className={`col-start-1 row-start-1 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            enabled
              ? "translate-y-0 opacity-100"
              : "translate-y-[120%] opacity-0"
          }`}
        >
          Sound on
        </span>
      </span>
    </button>
  );
}
