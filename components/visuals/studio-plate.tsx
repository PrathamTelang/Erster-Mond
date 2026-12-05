const CENTER = { x: 500, y: 640 };
const OUTER = 400;

function polar(angleDeg: number, radius: number) {
  const radians = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: CENTER.x + Math.cos(radians) * radius,
    y: CENTER.y + Math.sin(radians) * radius,
  };
}

export function StudioPlate() {
  const ticks = Array.from({ length: 72 }, (_, index) => {
    const angle = index * 5;
    const major = index % 6 === 0;
    const inner = polar(angle, OUTER - (major ? 16 : 7));
    const outer = polar(angle, OUTER);
    return (
      <line
        key={angle}
        x1={inner.x}
        y1={inner.y}
        x2={outer.x}
        y2={outer.y}
        stroke="#ffffff"
        strokeWidth={major ? 1.6 : 0.8}
        opacity={major ? 0.55 : 0.28}
      />
    );
  });

  const arcStart = polar(-54, OUTER);
  const arcEnd = polar(22, OUTER);

  return (
    <div className="grain relative aspect-[4/5] w-full overflow-hidden bg-paper-deep [contain:paint]">
      <svg viewBox="0 0 1000 1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-hidden"
      >
        <rect width="1000" height="1250" fill="#0a0a0a" />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={OUTER}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.4"
          opacity="0.5"
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={280}
          fill="none"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.28"
        />
        <line
          x1="60"
          y1={CENTER.y}
          x2="940"
          y2={CENTER.y}
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.22"
        />
        <line
          x1={CENTER.x}
          y1="150"
          x2={CENTER.x}
          y2="1130"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.22"
        />
        {ticks}
        <path
          d={`M${arcStart.x} ${arcStart.y} A ${OUTER} ${OUTER} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r="54"
          fill="#ffffff"
        />
        <circle
          cx={CENTER.x + 18}
          cy={CENTER.y}
          r="37"
          fill="#0a0a0a"
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r="6"
          fill="#ffffff"
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y - 54}
          x2={CENTER.x}
          y2={CENTER.y - 92}
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.45"
        />
        <text
          x={CENTER.x + 12}
          y={CENTER.y - 100}
          fill="#a3a3a3"
          fontSize="13"
          fontFamily="var(--font-jetbrains), monospace"
          letterSpacing="1.6"
        >
          62%
        </text>
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,2.4vw,2rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-graphite">Fig. 01 - Phase instrument</p>
          <p className="meta text-graphite">0 / 360</p>
        </div>
        <div className="flex items-end justify-between gap-4">
          <p className="meta text-graphite">Erster Mond / Studio</p>
          <p className="meta text-graphite">50.0</p>
        </div>
      </div>
    </div>
  );
}


