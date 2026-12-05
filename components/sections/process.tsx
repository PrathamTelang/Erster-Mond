"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const steps = [
  {
    title: "Read",
    body: "We learn the business, the audience and the real constraint.",
  },
  {
    title: "Frame",
    body: "We define the structure, the experience and the technical approach.",
  },
  {
    title: "Make",
    body: "We design, build and connect the parts, then test and launch.",
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.3,
  });

  return (
    <section className="wrap py-[clamp(5rem,10vw,9rem)]">
      <div className="hairline flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3.5">
        <p className="meta text-graphite">Process</p>
      </div>

      <div
        ref={sectionRef}
        className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-12 lg:grid-cols-12 lg:gap-8"
      >
        <div className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-[calc(var(--header-h)+3rem)]">
            <h2 className="display-l max-w-[8ch]">How we work</h2>

            <div className="mt-12 w-[210px]">
              <svg viewBox="0 0 200 108" aria-hidden="true" className="w-full">
                <path
                  d="M12 100a88 88 0 0 1 176 0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-rule"
                />
                {reduce ? (
                  <path
                    d="M12 100a88 88 0 0 1 176 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-ink"
                  />
                ) : (
                  <motion.path
                    d="M12 100a88 88 0 0 1 176 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-ink"
                    style={{ pathLength: progress }}
                  />
                )}
              </svg>
              <p className="display-m mt-8">{steps[active].title}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="mb-10 lg:hidden">
            <h2 className="display-l">How we work</h2>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              onViewportEnter={() => setActive(index)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
              className="border-t border-rule py-8 lg:min-h-[46vh] lg:py-10"
            >
              <h3 className="display-m">{step.title}</h3>
              <p className="mt-5 max-w-[42ch] text-[clamp(1.05rem,1.3vw,1.3rem)] leading-relaxed">
                {step.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
