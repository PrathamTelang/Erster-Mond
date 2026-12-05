"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

const steps = [
  {
    index: "01",
    title: "Read",
    body: "We learn the business, the audience, and the real constraint. The useful questions come before the first visual decision.",
    deliverables: ["Context", "Direction", "Priorities"],
  },
  {
    index: "02",
    title: "Frame",
    body: "We define the structure, the experience, and the technical approach. Strategy and art direction take shape together.",
    deliverables: ["Structure", "Prototype", "System"],
  },
  {
    index: "03",
    title: "Make",
    body: "We design, build, and connect the parts into one working whole. The result is tested in the browser, then launched with care.",
    deliverables: ["Design", "Build", "Launch"],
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
        <p className="meta text-graphite">
          <span className="text-ink">06</span>
          <span className="mx-2">/</span>
          Process
        </p>
        <p className="meta text-graphite">Three phases, one team</p>
      </div>

      <div
        ref={sectionRef}
        className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-12 lg:grid-cols-12 lg:gap-8"
      >
        <div className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-[calc(var(--header-h)+3rem)]">
            <h2 className="display-l max-w-[8ch]">How we work</h2>

            <div className="relative mt-12 w-[210px]">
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
                <line
                  x1="12"
                  y1="100"
                  x2="188"
                  y2="100"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-ink/20"
                />
              </svg>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-center">
                <span className="display-l tabular-nums leading-none">
                  {steps[active].index}
                </span>
              </div>
              <span className="meta absolute -bottom-6 left-0 text-graphite">
                01 / 03
              </span>
            </div>

            <p className="meta mt-10 text-graphite">
              {steps[active].title} / {steps[active].index}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="mb-10 lg:hidden">
            <h2 className="display-l">How we work</h2>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.index}
              onViewportEnter={() => setActive(index)}
              viewport={{ margin: "-45% 0px -45% 0px" }}
              className="border-t border-rule py-8 lg:min-h-[46vh] lg:py-10"
            >
              <div className="flex items-baseline gap-4">
                <span className="meta text-graphite">{step.index}</span>
                <h3 className="display-m">{step.title}</h3>
              </div>
              <p className="mt-5 max-w-[42ch] text-[clamp(1.05rem,1.3vw,1.3rem)] leading-relaxed">
                {step.body}
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {step.deliverables.map((item) => (
                  <li key={item} className="meta text-graphite">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
