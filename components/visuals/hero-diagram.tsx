/**
 * Decorative hero instrument: a coded phase diagram, not a photograph.
 * The mark is the brand's offset-disc glyph, drawn at architectural scale.
 */
export function HeroDiagram({ className = "" }: { className?: string }) {
  const ticks = Array.from({ length: 48 }, (_, index) => {
    const angle = (index / 48) * Math.PI * 2;
    const major = index % 4 === 0;
    const inner = 92;
    const outer = major ? 104 : 99;

    return (
      <line
        key={index}
        x1={150 + Math.cos(angle) * inner}
        y1={200 + Math.sin(angle) * inner}
        x2={150 + Math.cos(angle) * outer}
        y2={200 + Math.sin(angle) * outer}
        stroke="currentColor"
        strokeWidth={major ? 1.2 : 0.7}
        opacity={major ? 0.55 : 0.28}
      />
    );
  });

  return (
    <div
      className={`relative overflow-hidden border-l border-rule ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 400"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full text-ink"
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.16">
          <line x1="0" y1="200" x2="300" y2="200" />
          <line x1="150" y1="0" x2="150" y2="400" />
          <line x1="0" y1="100" x2="300" y2="100" />
          <line x1="0" y1="300" x2="300" y2="300" />
          <line x1="75" y1="0" x2="75" y2="400" />
          <line x1="225" y1="0" x2="225" y2="400" />
        </g>

        <circle
          cx="150"
          cy="200"
          r="128"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />
        <circle
          cx="150"
          cy="200"
          r="104"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.22"
        />
        <circle
          cx="150"
          cy="200"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.22"
        />

        {ticks}

        <circle cx="150" cy="200" r="46" fill="currentColor" />
        <circle cx="166" cy="200" r="34" fill="var(--paper)" />
        <circle
          cx="150"
          cy="200"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.5"
        />

        <path
          d="M86 146a88 88 0 0 1 34-34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity="0.9"
        />
        <circle cx="86" cy="146" r="3" fill="currentColor" />

        <line
          x1="150"
          y1="154"
          x2="150"
          y2="120"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <line
          x1="150"
          y1="246"
          x2="150"
          y2="286"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <line
          x1="104"
          y1="200"
          x2="66"
          y2="200"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
        <line
          x1="196"
          y1="200"
          x2="236"
          y2="200"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.45"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="meta text-graphite">Fig. 00</span>
          <span className="meta text-graphite">Phase 01</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <span className="meta text-graphite">First moon</span>
          <span className="meta tabular-nums text-graphite">0°—360°</span>
        </div>
      </div>
    </div>
  );
}
