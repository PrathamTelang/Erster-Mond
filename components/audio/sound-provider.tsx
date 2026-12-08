"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { SoundEngine, type SoundCue } from "@/lib/audio/sound-engine";

type SoundContextValue = {
  /** The user's preference for this visit. */
  enabled: boolean;
  /** True once audio is actually running. */
  active: boolean;
  /** True while the AudioContext is being created or resumed. */
  pending: boolean;
  toggle: () => void;
  play: (cue: SoundCue) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Owns the single sound engine for the whole site. Because it lives in the root
 * layout, client-side navigation never rebuilds the audio graph and the user's
 * choice survives every internal page change. A fresh document starts silent,
 * so the default is always OFF and the AudioContext is only created from an
 * explicit gesture.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [engine] = useState(() => new SoundEngine());

  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [pending, setPending] = useState(false);

  const enabledRef = useRef(false);
  const activeRef = useRef(false);
  const pendingRef = useRef(false);
  const disposeTimer = useRef<number | null>(null);

  const enable = useCallback(async () => {
    if (pendingRef.current) return;

    pendingRef.current = true;
    setPending(true);

    try {
      const started = await engine.enable();
      enabledRef.current = started;
      activeRef.current = started;
      setEnabled(started);
      setActive(started);

      if (started) engine.play("toggle-on");
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }, [engine]);

  const disable = useCallback(() => {
    engine.play("toggle-off");
    engine.disable();

    enabledRef.current = false;
    activeRef.current = false;
    setEnabled(false);
    setActive(false);
  }, [engine]);

  const toggle = useCallback(() => {
    if (pendingRef.current) return;
    if (enabledRef.current) disable();
    else void enable();
  }, [disable, enable]);

  const play = useCallback(
    (cue: SoundCue) => {
      if (!enabledRef.current || !activeRef.current) return;
      engine.play(cue);
    },
    [engine],
  );

  /* If the context was suspended by the browser or the OS, the next intentional
     interaction is allowed to wake it. */
  useEffect(() => {
    if (!enabled || !active) return;

    const wake = () => {
      void engine.resume();
    };

    document.addEventListener("pointerdown", wake, true);
    return () => document.removeEventListener("pointerdown", wake, true);
  }, [enabled, active, engine]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        engine.pause();
      } else if (enabledRef.current && activeRef.current) {
        void engine.resume();
      }
    };

    const onPageHide = () => engine.pause();

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted && enabledRef.current && activeRef.current) {
        void engine.resume();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [engine]);

  useEffect(() => {
    if (disposeTimer.current !== null) {
      window.clearTimeout(disposeTimer.current);
      disposeTimer.current = null;
    }

    return () => {
      /* Defer disposal by a tick. In development Strict Mode mounts, cleans up
         and mounts again; the next mount cancels this and keeps the graph. */
      disposeTimer.current = window.setTimeout(() => {
        engine.dispose();
        disposeTimer.current = null;
      }, 0);
    };
  }, [engine]);

  const firstPath = useRef(true);

  /* Arrival cue on client-side route changes. The first render is the page the
     visitor landed on, so it stays quiet. */
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }

    if (!enabledRef.current || !activeRef.current) return;
    if (prefersReducedMotion()) return;

    engine.play("page");
  }, [pathname, engine]);

  /* Selected, non-navigational interactions opt into a soft feedback tick with
     data-sound="tap". Hover and scroll deliberately never make a sound. */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!enabledRef.current || !activeRef.current) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const control = target.closest<HTMLElement>('[data-sound="tap"]');
      if (!control) return;
      if (
        control.hasAttribute("disabled") ||
        control.getAttribute("aria-disabled") === "true"
      ) {
        return;
      }

      engine.play("tap");
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [engine]);

  return (
    <SoundContext.Provider value={{ enabled, active, pending, toggle, play }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound(): SoundContextValue {
  const value = useContext(SoundContext);
  if (!value) {
    throw new Error("useSound must be used inside a SoundProvider");
  }
  return value;
}
