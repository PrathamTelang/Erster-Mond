"use client";

import { useState } from "react";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { aurelMedia, aurelParts } from "@/lib/aurel";

export function PartsSelector() {
  const [selected, setSelected] = useState(0);
  const part = aurelParts[selected];
  const media = aurelMedia[part.media];

  return (
    <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
      <div
        className="col-span-4 md:col-span-4"
        role="group"
        aria-label="Machine components"
      >
        <p className="meta border-b border-rule pb-3 text-ink">Components</p>
        <ul>
          {aurelParts.map((item, index) => (
            <li key={item.number}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
                className={`group flex min-h-14 w-full items-baseline gap-5 border-b border-rule py-3 text-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:hover:translate-x-1 ${
                  index === selected ? "text-ink" : "text-ink/55"
                }`}
              >
                <span className="meta shrink-0">{item.number}</span>
                <span className="text-[clamp(1rem,1.6vw,1.35rem)] tracking-[-0.02em]">
                  {item.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-span-4 md:col-span-7 md:col-start-6">
        <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
          <ProjectVisual variant={media.variant} alt={media.alt} />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] flex items-start justify-between p-4 text-ink sm:p-5">
            <p className="meta">Selected component</p>
            <p className="meta">
              {part.number} / 0{aurelParts.length}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-y-3 md:gap-x-6">
          <h3 className="display-m col-span-4 md:col-span-5">{part.title}</h3>
          <p
            aria-live="polite"
            className="col-span-4 max-w-[38ch] text-[18px] leading-relaxed text-ink md:col-span-6 md:col-start-7"
          >
            {part.body}
          </p>
        </div>
      </div>
    </div>
  );
}
