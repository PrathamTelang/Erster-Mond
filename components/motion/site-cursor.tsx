"use client";

import { useEffect, useRef, useState } from "react";
import { PhaseMark } from "@/components/ui/phase-mark";

/**
 * The brand glyph as the pointer. The disc sits exactly on the point, so aim is
 * still precise; a hairline ring fades in over anything clickable.
 *
 * Only armed for a real mouse: touch keeps the native behaviour, and an open
 * dialog (the site menu lives in the top layer) hands the cursor back so the
 * menu never ends up without one.
 */

const TEXT_TARGETS =
  'textarea, [contenteditable="true"], input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"])';

const LINK_TARGETS =
  'a, button, summary, label, select, [role="button"], [role="link"], [data-cursor="link"]';

type CursorMode = "idle" | "link" | "text";

/** How quickly the ring catches up with the disc, in milliseconds. */
const FOLLOW_MS = 60;

export function SiteCursor() {
  const [mode, setMode] = useState<CursorMode>("idle");
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
      return;
    }

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!cursor || !dot || !ring) return;

    const root = document.documentElement;
    let armed = false;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const point = { x: -80, y: -80 };
    const eased = { x: -80, y: -80 };
    let dotTransform = "";
    let ringTransform = "";
    let frame = 0;
    let last = 0;
    let shown = false;

    // The disc is written straight from the event, so it never trails the hand
    // if a frame is late; only the ring is eased.
    const placeDot = () => {
      const value = `translate3d(${point.x}px, ${point.y}px, 0)`;
      if (value === dotTransform) return;
      dotTransform = value;
      dot.style.transform = value;
    };

    const paint = (time: number) => {
      const elapsed = last ? Math.min(time - last, 48) : 16;
      last = time;

      // Exponential easing so the ring reads the same at any refresh rate.
      const catchUp = reduce.matches ? 1 : 1 - Math.exp(-elapsed / FOLLOW_MS);
      eased.x += (point.x - eased.x) * catchUp;
      eased.y += (point.y - eased.y) * catchUp;

      const settled =
        Math.abs(point.x - eased.x) < 0.05 && Math.abs(point.y - eased.y) < 0.05;
      if (settled) {
        eased.x = point.x;
        eased.y = point.y;
      }

      const value = `translate3d(${eased.x}px, ${eased.y}px, 0)`;
      if (value !== ringTransform) {
        ringTransform = value;
        ring.style.transform = value;
      }

      placeDot();
      frame = settled ? 0 : requestAnimationFrame(paint);
    };

    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(paint);
    };

    const setShown = (next: boolean) => {
      if (shown === next) return;
      shown = next;
      cursor.setAttribute("data-visible", next ? "true" : "false");
    };

    const readMode = (target: Element | null) => {
      if (!target) return;
      if (target.closest(TEXT_TARGETS)) setMode("text");
      else if (target.closest(LINK_TARGETS)) setMode("link");
      else setMode("idle");
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!armed) {
        // The native cursor stays until there is a real position to replace it;
        // from the first move on, the glyph is the pointer.
        armed = true;
        root.setAttribute("data-cursor-active", "");
      }
      point.x = event.clientX;
      point.y = event.clientY;
      placeDot();
      wake();
      setShown(true);
    };

    const onOver = (event: Event) => {
      readMode(event.target instanceof Element ? event.target : null);
    };

    // A still pointer over scrolling content should still change its state.
    let scrollFrame = 0;
    const onScroll = () => {
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        readMode(document.elementFromPoint(point.x, point.y));
      });
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") setPressed(true);
    };

    const onUp = () => setPressed(false);

    const onCancel = () => {
      setPressed(false);
      setShown(false);
    };

    const onLeave = (event: PointerEvent) => {
      if (!event.relatedTarget) setShown(false);
    };

    const onBlur = () => setShown(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onCancel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onBlur);
    document.addEventListener("pointerout", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      root.removeAttribute("data-cursor-active");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="site-cursor"
      data-mode={mode}
      data-pressed={pressed ? "true" : "false"}
    >
      <span ref={ringRef} className="site-cursor__ring" />
      <span ref={dotRef} className="site-cursor__dot">
        <PhaseMark id="cursor" className="h-full w-full" />
      </span>
    </div>
  );
}
