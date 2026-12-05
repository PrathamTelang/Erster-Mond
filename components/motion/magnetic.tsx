"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

export function Magnetic({
  children,
  className = "",
  strength = 0.25,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const spring = { stiffness: 260, damping: 20, mass: 0.35 };
  const x = useSpring(dx, spring);
  const y = useSpring(dy, spring);

  const onPointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    dx.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    dy.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    dx.set(0);
    dy.set(0);
  };

  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlurCapture={reset}
      className={`inline-flex ${className}`}
    >
      <motion.span
        style={{ x, y }}
        className="inline-flex will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}
