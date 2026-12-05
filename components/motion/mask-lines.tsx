"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type MaskLinesProps = {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  onLoad?: boolean;
};

export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  onLoad = false,
}: MaskLinesProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "0px 0px -10% 0px",
  });
  const show = reduce || onLoad || inView;

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span
          key={index}
          className="block overflow-hidden pt-[0.2em] -mt-[0.2em] pb-[0.22em] -mb-[0.22em]"
        >
          <motion.span
            className={`block ${lineClassName}`}
            initial={reduce ? false : { y: "132%" }}
            animate={show ? { y: 0 } : undefined}
            transition={{
              duration: 0.62,
              delay: delay + index * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
