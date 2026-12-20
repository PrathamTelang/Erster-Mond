"use client";

import { useEffect, useRef } from "react";
import { PhaseMark } from "@/components/ui/phase-mark";

/** The half-moon glyph follows the pointer directly, with no hover states. */
export function SiteCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
      return;
    }

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const root = document.documentElement;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.setAttribute("data-visible", "true");
      if (!root.hasAttribute("data-cursor-active")) {
        root.setAttribute("data-cursor-active", "");
      }
    };

    const onBlur = () => cursor.setAttribute("data-visible", "false");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onBlur);

    return () => {
      root.removeAttribute("data-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div ref={cursorRef} aria-hidden="true" className="site-cursor">
      <span ref={dotRef} className="site-cursor__dot">
        <PhaseMark id="cursor" className="h-full w-full" />
      </span>
    </div>
  );
}
