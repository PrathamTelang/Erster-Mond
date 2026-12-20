"use client";

import { useState } from "react";
import { AurelMedia } from "@/components/aurel/aurel-media";
import { CaseMedia } from "@/components/work/case-study-shell";
import { aurelParts } from "@/lib/aurel";

export function PartsSelector() {
  const [selected, setSelected] = useState(0);
  const part = aurelParts[selected];

  return (
    <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
      <div
        className="lg:col-span-5"
        role="group"
        aria-label="Machine components"
      >
        <p className="meta border-b border-white/10 pb-3 text-ink">
          Components
        </p>
        <ul>
          {aurelParts.map((item, index) => (
            <li key={item.number}>
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
                className={`group flex min-h-14 w-full items-baseline gap-5 border-b border-white/10 py-3 text-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:hover:translate-x-1 ${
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

      <div className="lg:col-span-7">
        <CaseMedia>
          <AurelMedia id={part.media} />
        </CaseMedia>

        <div className="mt-6 grid grid-cols-1 gap-y-3 md:grid-cols-12 md:gap-x-6">
          <h3 className="display-m md:col-span-5">{part.title}</h3>
          <p
            aria-live="polite"
            className="max-w-[38ch] text-[18px] leading-relaxed text-ink md:col-span-6 md:col-start-7"
          >
            {part.body}
          </p>
        </div>
        <p className="meta mt-3 text-ink/60">
          {part.number} / {String(aurelParts.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}
