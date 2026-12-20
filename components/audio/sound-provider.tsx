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
  /** The user's preference: ON unless they explicitly turn sound off. */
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

type StartMode = "auto" | "user";

/**
 * Owns the single sound engine for the whole site. Because it lives in the root
 * layout, client-side navigation never rebuilds the audio graph and the user's
 * choice survives every internal page change.
 *
 * Sound is ON by default. The engine is started as soon as the provider mounts;
 * browsers that require a gesture first simply report `blocked`, and the first
 * pointer or key interaction starts it then. Turning sound off is always an
 * explicit choice.
 */
export function SoundProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [engine] = useState(() => new SoundEngine());

  const [enabled, setEnabled] = useState(true);
  const [active, setActive] = useState(false);
  const [pending, setPending] = useState(false);

  const enabledRef = useRef(true);
  const activeRef = useRef(false);
  const pendingRef = useRef(false);
  const retryRef = useRef(false);
  const attemptRef = useRef(0);
  const startRef = useRef<(mode: StartMode) => void>(() => {});
  const disposeTimer = useRef<number | null>(null);

  const start = useCallback(
    async (mode: StartMode) => {
      /* A gesture can arrive while the autoplay attempt is still pending. Queue
         one retry instead of dropping it. */
      if (pendingRef.current) {
        retryRef.current = true;
        return;
      }

      pendingRef.current = true;
      retryRef.current = false;
      setPending(true);

      const attempt = ++attemptRef.current;

      try {
        const result = await engine.enable();

        /* A toggle-off has invalidated this attempt. */
        if (attempt !== attemptRef.current) return;

        if (result === "running") {
          activeRef.current = true;
          setActive(true);
          if (mode === "user") engine.play("toggle-on");
          return;
        }

        activeRef.current = false;
        setActive(false);

        /* The track itself could not be loaded. Do not pretend it is on. */
        if (result === "failed") {
          enabledRef.current = false;
          setEnabled(false);
        }
      } catch {
        /* Autoplay/startup errors must never bubble into rendering. A blocked
           context will be retried on the next user gesture. */
        if (attempt === attemptRef.current) {
          activeRef.current = false;
          setActive(false);
        }
      } finally {
        if (attempt === attemptRef.current) {
          pendingRef.current = false;
          setPending(false);

          if (retryRef.current) {
            retryRef.current = false;
            if (enabledRef.current && !activeRef.current) {
              startRef.current("auto");
            }
          }
        } else {
          pendingRef.current = false;
          retryRef.current = false;
          setPending(false);
        }
      }
    },
    [engine],
  );

  useEffect(() => {
    startRef.current = (mode) => void start(mode);
  }, [start]);

  /* Try to start right away. If autoplay policy blocks it, the same start runs
     again on the first gesture below. */
  useEffect(() => {
    void start("auto");
  }, [start]);

  /* Browsers require a gesture before audio may play. The first pointer, key or
     touch retries a blocked start; while already running, it wakes a context
     that the OS or browser suspended. */
  useEffect(() => {
    const wake = () => {
      if (!enabledRef.current) return;

      if (activeRef.current) {
        void engine.resume();
        return;
      }

      void start("auto");
    };

    window.addEventListener("pointerdown", wake, true);
    window.addEventListener("keydown", wake, true);
    window.addEventListener("touchstart", wake, true);

    return () => {
      window.removeEventListener("pointerdown", wake, true);
      window.removeEventListener("keydown", wake, true);
      window.removeEventListener("touchstart", wake, true);
    };
  }, [engine, start]);

  const disable = useCallback(() => {
    /* Cancel any in-flight start before touching the engine. */
    attemptRef.current += 1;
    engine.play("toggle-off");
    engine.disable();

    enabledRef.current = false;
    activeRef.current = false;
    setEnabled(false);
    setActive(false);
  }, [engine]);

  const toggle = useCallback(() => {
    if (!enabledRef.current) {
      enabledRef.current = true;
      setEnabled(true);
      void start("user");
      return;
    }

    /* The switch is on, but the browser has not allowed audio to run yet. A
       click here is the gesture that starts it; turning it off only makes
       sense once there is something to turn off. */
    if (!activeRef.current) {
      void start("user");
      return;
    }

    disable();
  }, [disable, start]);

  const play = useCallback(
    (cue: SoundCue) => {
      if (!enabledRef.current || !activeRef.current) return;
      engine.play(cue);
    },
    [engine],
  );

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
