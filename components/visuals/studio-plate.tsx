const rules = Array.from({ length: 26 }, (_, index) => 170 + index * 37);

export function StudioPlate() {
  return (
    <div className="grain relative aspect-[4/5] w-full overflow-hidden bg-paper-deep [contain:paint]">
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full overflow-hidden"
      >
        <rect width="1000" height="1250" fill="#0a0a0a" />
        {rules.map((y, index) => (
          <line
            key={y}
            x1="90"
            x2="910"
            y1={y}
            y2={y}
            stroke="#ffffff"
            strokeWidth="1"
            opacity={index % 5 === 0 ? 0.16 : 0.07}
          />
        ))}
        <line
          x1="500"
          y1="150"
          x2="500"
          y2="1100"
          stroke="#ffffff"
          strokeWidth="1"
          opacity="0.12"
        />
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,2.4vw,2rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-graphite">Erster Mond</p>
          <p className="meta text-graphite">Studio</p>
        </div>
        <div>
          <p className="serif-italic text-[clamp(2.5rem,7vw,5rem)] leading-[0.9] tracking-[-0.03em]">
            first moon.
          </p>
          <p className="meta mt-5 text-graphite">
            Design and build, one team.
          </p>
        </div>
      </div>
    </div>
  );
}
