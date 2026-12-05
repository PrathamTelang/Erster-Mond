import type { PlateVariant } from "@/lib/projects";

type ProjectVisualProps = {
  variant: PlateVariant;
  alt: string;
  className?: string;
  showLabels?: boolean;
};

const C = {
  paper: "#000000",
  paperDeep: "#0a0a0a",
  paperMid: "#141414",
  ink: "#f2f2f2",
  graphite: "#a0a0a0",
  steel: "#555555",
  concrete: "#2a2a2a",
  concreteDark: "#0d0d0d",
  clay: "#2e2e2e",
  clayDark: "#e8e8e8",
  sand: "#111111",
  moss: "#3a3a3a",
  mossLight: "#cfcfcf",
  deepGreen: "#050505",
  signal: "#ffffff",
  signalLight: "#ffffff",
} as const;

function Grid({
  width,
  height,
  step,
  opacity = 0.08,
  color = C.paper,
}: {
  width: number;
  height: number;
  step: number;
  opacity?: number;
  color?: string;
}) {
  const lines = [];
  for (let x = step; x < width; x += step) {
    lines.push(
      <line
        key={`v${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={height}
        stroke={color}
        strokeWidth="1"
        opacity={opacity}
      />,
    );
  }
  for (let y = step; y < height; y += step) {
    lines.push(
      <line
        key={`h${y}`}
        x1={0}
        y1={y}
        x2={width}
        y2={y}
        stroke={color}
        strokeWidth="1"
        opacity={opacity}
      />,
    );
  }
  return <g aria-hidden="true">{lines}</g>;
}

function RelayCover() {
  return (
    <>
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1600" height="900" fill={C.ink} />
        <Grid width={1600} height={900} step={100} opacity={0.09} />
        <rect x="1080" y="0" width="520" height="900" fill={C.concreteDark} />
        <circle cx="1240" cy="510" r="300" fill="none" stroke={C.paper} strokeWidth="1" opacity="0.2" />
        <circle cx="1240" cy="510" r="190" fill="none" stroke={C.paper} strokeWidth="1" opacity="0.3" />
        <circle cx="1240" cy="510" r="70" fill={C.paper} />
        <circle cx="1275" cy="510" r="62" fill={C.ink} />

        <g stroke={C.steel} strokeWidth="1.5" opacity="0.55" fill="none">
          <path d="M70 680h250v-120h180" />
          <path d="M70 760h360v-120h140" />
          <path d="M500 620h260v150h170" />
          <path d="M760 540h180v-140h160" />
        </g>
        <g fill={C.paper}>
          <circle cx="70" cy="680" r="6" />
          <circle cx="70" cy="760" r="6" />
          <circle cx="500" cy="620" r="6" />
          <circle cx="760" cy="540" r="6" />
          <circle cx="1100" cy="400" r="6" />
        </g>
        <circle cx="1100" cy="400" r="14" fill="none" stroke={C.signalLight} strokeWidth="2" />
        <circle cx="1100" cy="400" r="4" fill={C.signalLight} />
        <line x1="1080" y1="0" x2="1080" y2="900" stroke={C.paper} strokeWidth="1" opacity="0.22" />
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,2.6vw,2.5rem)] text-ink">
        <div className="flex items-start justify-between gap-6">
          <p className="meta">Concept — 2026</p>
          <p className="meta hidden text-right sm:block">
            Custom software / Integrations
          </p>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-[60%]">
            <p className="display-l text-ink">
              Relay
            </p>
            <p className="meta mt-4 text-ink/65">
              One source of truth for the work.
            </p>
          </div>
          <p className="meta hidden max-w-[18ch] text-right leading-[1.8] text-ink/55 md:block">
            Orders / Stock / Invoices / Dispatch
          </p>
        </div>
      </div>
    </>
  );
}

function RelayFlow() {
  const stages = [
    { index: "01", title: "Order", detail: "Shop / Manual", y: 300 },
    { index: "02", title: "Stock", detail: "Reserve / Release", y: 520 },
    { index: "03", title: "Invoice", detail: "Review required", y: 740 },
    { index: "04", title: "Dispatch", detail: "Courier / Tracking", y: 960 },
  ];

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paperDeep} />
        <Grid width={1000} height={1250} step={100} opacity={0.12} color={C.ink} />
        <line x1="210" y1="230" x2="210" y2="1030" stroke={C.ink} strokeWidth="1.2" opacity="0.35" />
        {stages.map((stage, index) => {
          const isException = stage.index === "03";
          return (
            <g key={stage.index}>
              <circle
                cx="210"
                cy={stage.y}
                r="18"
                fill={isException ? C.signal : C.ink}
              />
              <circle cx="210" cy={stage.y} r="6" fill={C.paper} />
              <text
                x="270"
                y={stage.y - 14}
                fill={C.ink}
                fontSize="58"
                fontFamily="var(--font-sans), sans-serif"
                fontWeight="500"
                letterSpacing="-2"
              >
                {stage.index}
              </text>
              <text
                x="370"
                y={stage.y - 18}
                fill={C.ink}
                fontSize="34"
                fontFamily="var(--font-sans), sans-serif"
                fontWeight="500"
                letterSpacing="-1"
              >
                {stage.title}
              </text>
              <text
                x="370"
                y={stage.y + 16}
                fill={C.graphite}
                fontSize="15"
                fontFamily="var(--font-jetbrains), monospace"
                letterSpacing="2"
              >
                {stage.detail.toUpperCase()}
              </text>
              {index < stages.length - 1 ? (
                <line
                  x1="210"
                  y1={stage.y + 18}
                  x2="210"
                  y2={stages[index + 1].y - 18}
                  stroke={isException ? C.signal : C.ink}
                  strokeWidth="1.2"
                  strokeDasharray={isException ? "5 6" : undefined}
                  opacity={isException ? 0.8 : 0.3}
                />
              ) : null}
            </g>
          );
        })}
        <path
          d="M770 740h90v-210h40"
          fill="none"
          stroke={C.signal}
          strokeWidth="1.4"
          strokeDasharray="5 6"
        />
        <circle cx="900" cy="530" r="5" fill={C.signal} />
        <line x1="70" y1="1100" x2="930" y2="1100" stroke={C.ink} strokeWidth="1" opacity="0.2" />
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-graphite">Order flow / 04 stages</p>
          <p className="meta text-graphite">Concept — Relay</p>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="meta text-graphite">Exception handling / human review</p>
          <p className="meta text-signal">03</p>
        </div>
      </div>
    </>
  );
}

function RelayLedger() {
  const rows = [
    ["1042", "Kiln & Co.", "Paid", "€ 1,240"],
    ["1043", "Atelier North", "Paid", "€ 860"],
    ["1044", "Field Notes", "Review", "€ 2,100"],
    ["1045", "Meridian", "Paid", "€ 3,480"],
    ["1046", "Studio Nine", "Sent", "€ 740"],
  ];

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paper} />
        <line x1="90" y1="220" x2="910" y2="220" stroke={C.ink} strokeWidth="1.5" />
        <line x1="90" y1="1030" x2="910" y2="1030" stroke={C.ink} strokeWidth="1.5" />
        <rect x="90" y="640" width="820" height="88" fill={C.signal} opacity="0.08" />
        <rect x="90" y="640" width="5" height="88" fill={C.signal} />
        {rows.map((row, index) => {
          const y = 280 + index * 88;
          const isException = row[2] === "Review";
          return (
            <g key={row[0]}>
              <text
                x="90"
                y={y}
                fill={C.graphite}
                fontSize="14"
                fontFamily="var(--font-jetbrains), monospace"
                letterSpacing="1.5"
              >
                {row[0]}
              </text>
              <text
                x="220"
                y={y + 2}
                fill={C.ink}
                fontSize="24"
                fontFamily="var(--font-sans), sans-serif"
                fontWeight="500"
                letterSpacing="-0.8"
              >
                {row[1]}
              </text>
              <text
                x="650"
                y={y}
                fill={isException ? C.signal : C.graphite}
                fontSize="13"
                fontFamily="var(--font-jetbrains), monospace"
                letterSpacing="1.5"
              >
                {row[2].toUpperCase()}
              </text>
              <text
                x="910"
                y={y + 2}
                fill={C.ink}
                fontSize="21"
                fontFamily="var(--font-jetbrains), monospace"
                textAnchor="end"
              >
                {row[3]}
              </text>
              {index < rows.length - 1 ? (
                <line
                  x1="90"
                  y1={y + 30}
                  x2="910"
                  y2={y + 30}
                  stroke={C.ink}
                  strokeWidth="1"
                  opacity="0.16"
                />
              ) : null}
            </g>
          );
        })}
        <text
          x="90"
          y="1130"
          fill={C.graphite}
          fontSize="14"
          fontFamily="var(--font-jetbrains), monospace"
          letterSpacing="2"
        >
          TOTAL / 05 ORDERS
        </text>
        <text
          x="910"
          y="1130"
          fill={C.ink}
          fontSize="42"
          fontFamily="var(--font-sans), sans-serif"
          fontWeight="500"
          textAnchor="end"
          letterSpacing="-1.5"
        >
          € 8,420
        </text>
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-graphite">Ledger / week 12</p>
          <p className="meta text-graphite">Concept — Relay</p>
        </div>
        <p className="meta text-graphite">One exception / one owner</p>
      </div>
    </>
  );
}

function RelayMap() {
  const nodes = [
    { x: 190, y: 230, label: "Shop", detail: "Orders" },
    { x: 1010, y: 220, label: "Stock", detail: "Movements" },
    { x: 210, y: 610, label: "Ledger", detail: "Invoices" },
    { x: 1010, y: 610, label: "Courier", detail: "Tracking" },
  ];

  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill={C.paperDeep} />
        <Grid width={1200} height={800} step={100} opacity={0.12} color={C.ink} />
        <g fill="none" stroke={C.ink} strokeWidth="1.4" opacity="0.45">
          <path d="M190 230h240v170h160" />
          <path d="M1010 220h-250v180h-170" />
          <path d="M210 610h260v-190h120" />
          <path d="M1010 610h-260v-190h-120" />
        </g>
        <g fill="none" stroke={C.signal} strokeWidth="1.6" strokeDasharray="5 6">
          <path d="M490 400h220" />
        </g>
        <circle cx="600" cy="400" r="58" fill={C.ink} />
        <circle cx="600" cy="400" r="18" fill={C.paper} />
        <circle cx="600" cy="400" r="5" fill={C.signal} />
        {nodes.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="9" fill={C.paper} stroke={C.ink} strokeWidth="1.4" />
            <circle cx={node.x} cy={node.y} r="3" fill={C.ink} />
            <text
              x={node.x}
              y={node.y - 30}
              fill={C.ink}
              fontSize="15"
              fontFamily="var(--font-jetbrains), monospace"
              letterSpacing="2"
              textAnchor="middle"
            >
              {node.label.toUpperCase()}
            </text>
            <text
              x={node.x}
              y={node.y + 34}
              fill={C.graphite}
              fontSize="12"
              fontFamily="var(--font-jetbrains), monospace"
              letterSpacing="1.2"
              textAnchor="middle"
            >
              {node.detail.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-graphite">Integration map / 04 nodes</p>
          <p className="meta text-graphite">Typed APIs / retries</p>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="meta text-graphite">Shop / Stock / Ledger / Courier</p>
          <p className="meta text-signal">Live</p>
        </div>
      </div>
    </>
  );
}

function KilnCover() {
  return (
    <>
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1600" height="900" fill={C.sand} />
        <rect x="742" width="858" height="900" fill={C.clay} />
        <line x1="742" y1="0" x2="742" y2="900" stroke={C.paper} strokeWidth="2" opacity="0.55" />
        <g className="hidden sm:block">
          <line x1="820" y1="762" x2="1500" y2="762" stroke={C.paper} strokeWidth="2" opacity="0.8" />
          <ellipse cx="860" cy="760" rx="120" ry="16" fill={C.ink} opacity="0.2" />
          <ellipse cx="1000" cy="760" rx="80" ry="12" fill={C.ink} opacity="0.16" />
          <ellipse cx="1150" cy="760" rx="62" ry="10" fill={C.ink} opacity="0.16" />

          <path d="M952 760V566c0-42 8-66 20-88V372h56v106c12 22 20 46 20 88v194Z" fill={C.clayDark} />
          <path d="M966 738V570c0-38 7-60 18-82v-96" fill="none" stroke={C.paper} strokeWidth="4" opacity="0.45" />

          <ellipse cx="860" cy="644" rx="92" ry="18" fill={C.clayDark} />
          <path d="M768 644c10 72 44 116 92 116s82-44 92-116Z" fill={C.clayDark} />
          <path d="M782 660c10 56 38 90 74 92" fill="none" stroke={C.paper} strokeWidth="4" opacity="0.35" />

          <ellipse cx="1150" cy="540" rx="42" ry="11" fill={C.clayDark} />
          <path d="M1108 540v220h84V540Z" fill={C.clayDark} />
          <path d="M1112 592h76M1112 700h76" stroke={C.paper} strokeWidth="3" opacity="0.35" />
        </g>
        <path d="M742 780h858" stroke={C.paper} strokeWidth="1" opacity="0.28" />
      </svg>

      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,2.6vw,2.5rem)]">
        <div className="flex items-start justify-between gap-6 text-ink/70">
          <p className="meta">Concept — 2026</p>
          <p className="meta hidden text-right sm:block">Commerce / Art direction</p>
        </div>
        <div className="max-w-[62%]">
          <p className="display-l text-ink">
            Kiln
            <br />
            &amp; Co.
          </p>
          <p className="meta mt-4 text-ink/70">
            Objects for the table, made slowly.
          </p>
        </div>
      </div>
    </>
  );
}

function KilnRings() {
  const rings = Array.from({ length: 11 }, (_, index) => {
    const rx = 430 - index * 31;
    return (
      <ellipse
        key={rx}
        cx="500"
        cy="640"
        rx={rx}
        ry={rx * 0.72}
        fill="none"
        stroke={C.paper}
        strokeWidth={index === 0 ? 3 : 1.4}
        opacity={0.9 - index * 0.055}
      />
    );
  });

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.clayDark} />
        <g>{rings}</g>
        <line x1="70" y1="640" x2="930" y2="640" stroke={C.paper} strokeWidth="1" opacity="0.25" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-4">
          <p className="meta text-ink/70">Study 01</p>
          <p className="meta text-ink/70">Tenmoku</p>
        </div>
        <div>
          <p className="display-l text-ink">Rim</p>
          <p className="meta mt-3 text-ink/70">Stoneware / 14 cm</p>
        </div>
      </div>
    </>
  );
}

function KilnShelf() {
  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill={C.sand} />
        <line x1="70" y1="402" x2="1130" y2="402" stroke={C.ink} strokeWidth="1.5" opacity="0.55" />
        <line x1="70" y1="690" x2="1130" y2="690" stroke={C.ink} strokeWidth="1.5" opacity="0.55" />

        <g fill={C.clayDark}>
          <ellipse cx="210" cy="400" rx="44" ry="6" opacity="0.2" />
          <path d="M188 400v-96c0-14 10-22 22-22s22 8 22 22v96Z" />
          <ellipse cx="210" cy="304" rx="22" ry="5" fill={C.ink} />

          <ellipse cx="420" cy="400" rx="54" ry="7" opacity="0.2" />
          <ellipse cx="420" cy="352" rx="50" ry="10" fill={C.ink} />
          <path d="M370 352c6 34 24 48 50 48s44-14 50-48Z" />

          <ellipse cx="650" cy="400" rx="38" ry="5" opacity="0.2" />
          <path d="M632 400V318h36v82Z" />
          <path d="M632 400c0-10 8-16 18-16s18 6 18 16" fill="none" stroke={C.sand} strokeWidth="2" opacity="0.5" />

          <ellipse cx="860" cy="400" rx="30" ry="4" opacity="0.2" />
          <path d="M840 400c0-46 8-72 20-72s20 26 20 72Z" />

          <ellipse cx="1050" cy="400" rx="34" ry="5" opacity="0.2" />
          <path d="M1030 400v-58c0-8 8-14 20-14s20 6 20 14v58Z" />
        </g>

        <g fill={C.graphite}>
          <ellipse cx="200" cy="688" rx="66" ry="8" opacity="0.2" />
          <path d="M140 688c0-58 26-96 60-96s60 38 60 96Z" />
          <ellipse cx="200" cy="592" rx="60" ry="11" fill={C.clayDark} />

          <ellipse cx="440" cy="688" rx="72" ry="8" opacity="0.2" />
          <path d="M394 688V510c0-18 20-30 46-30s46 12 46 30v178Z" />
          <path d="M404 550h72M404 600h72M404 650h72" stroke={C.sand} strokeWidth="2" opacity="0.4" />

          <ellipse cx="700" cy="688" rx="56" ry="7" opacity="0.2" />
          <path d="M660 688c0-70 14-110 40-110s40 40 40 110Z" />

          <ellipse cx="940" cy="688" rx="48" ry="6" opacity="0.2" />
          <path d="M908 688V560c0-12 14-20 32-20s32 8 32 20v128Z" />

          <ellipse cx="1090" cy="688" rx="40" ry="5" opacity="0.2" />
          <ellipse cx="1090" cy="656" rx="38" ry="8" fill={C.clayDark} />
          <path d="M1052 656c4 22 18 32 38 32s34-10 38-32Z" />
        </g>
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <p className="meta text-ink/60">Shelf study / 06 objects</p>
        <p className="meta text-ink/60">Concept — Kiln &amp; Co.</p>
      </div>
    </>
  );
}

function MeridianCover() {
  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.concreteDark} />
        <Grid width={1000} height={1250} step={125} opacity={0.07} />
        <polygon points="0,0 520,0 200,1250 0,1250" fill={C.paper} opacity="0.045" />
        <g>
          <rect x="110" y="830" width="780" height="320" fill={C.concrete} />
          <rect x="110" y="830" width="780" height="18" fill={C.paper} />
          <rect x="820" y="848" width="70" height="302" fill={C.steel} />
          <rect x="240" y="700" width="520" height="130" fill={C.paperMid} />
          <rect x="240" y="700" width="520" height="12" fill={C.paper} />
          <rect x="690" y="712" width="70" height="118" fill={C.steel} />
          <rect x="370" y="600" width="260" height="100" fill={C.concrete} />
          <rect x="370" y="600" width="260" height="10" fill={C.paper} />
          <rect x="560" y="610" width="70" height="90" fill={C.steel} />
          <rect x="450" y="540" width="100" height="60" fill={C.concrete} />
          <rect x="450" y="540" width="100" height="8" fill={C.paper} />
          <rect x="540" y="360" width="14" height="180" fill={C.concrete} />
          <rect x="554" y="360" width="6" height="180" fill={C.graphite} />
          <rect x="500" y="348" width="18" height="18" fill={C.signalLight} />
        </g>
        <line x1="80" y1="1150" x2="920" y2="1150" stroke={C.paper} strokeWidth="1" opacity="0.2" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <div className="flex items-start justify-between gap-4">
          <p className="display-m tracking-[-0.02em]">Meridian</p>
          <p className="meta text-ink/70">Architecture / 2025</p>
        </div>
        <div className="flex items-end justify-between gap-6 bg-paper/90 px-3 py-2">
          <p className="meta max-w-[18ch] leading-relaxed text-ink/80">
            A practice for buildings and the rooms between them.
          </p>
          <p className="meta text-ink/70">01 — Practice</p>
        </div>
      </div>
    </>
  );
}

function MeridianStair() {
  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill={C.concrete} />
        <g opacity="0.22" stroke={C.ink} strokeWidth="1">
          <line x1="0" y1="200" x2="1200" y2="200" />
          <line x1="0" y1="400" x2="1200" y2="400" />
          <line x1="0" y1="600" x2="1200" y2="600" />
          <line x1="300" y1="0" x2="300" y2="800" />
          <line x1="600" y1="0" x2="600" y2="800" />
          <line x1="900" y1="0" x2="900" y2="800" />
        </g>
        <path
          d="M120 690h160v-70h160v-80h160v-90h160v-90h160v-90h180"
          fill="none"
          stroke={C.ink}
          strokeWidth="7"
        />
        <path
          d="M120 690h160v-70h160v-80h160v-90h160v-90h160v-90h180v440H120Z"
          fill={C.ink}
          opacity="0.06"
        />
        <line x1="120" y1="730" x2="1180" y2="730" stroke={C.ink} strokeWidth="2" />
        <circle cx="1110" cy="280" r="8" fill={C.signal} />
        <line x1="1110" y1="280" x2="1110" y2="730" stroke={C.signal} strokeWidth="1" strokeDasharray="4 6" opacity="0.6" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink/70">
        <p className="meta">Section A—A</p>
        <div className="flex items-end justify-between gap-6">
          <p className="meta">Concrete / 2400 mm</p>
          <p className="meta">02</p>
        </div>
      </div>
    </>
  );
}

function MeridianFacade() {
  const cells = [];
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      const lit = row === 4 && col === 3;
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={160 + col * 120}
          y={170 + row * 110}
          width="86"
          height="76"
          fill={lit ? C.signal : "none"}
          stroke={C.ink}
          strokeWidth="1.4"
          opacity={lit ? 1 : 0.6}
        />,
      );
    }
  }

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paperMid} />
        <g>{cells}</g>
        <line x1="120" y1="1160" x2="880" y2="1160" stroke={C.ink} strokeWidth="2" />
        <polygon points="0,1250 1000,240 1000,1250" fill={C.ink} opacity="0.05" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink/70">
        <p className="meta">South elevation</p>
        <div className="flex items-end justify-between gap-6">
          <p className="meta">One window lit</p>
          <p className="meta">03</p>
        </div>
      </div>
    </>
  );
}

function FieldCover() {
  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill={C.paperMid} />
        <rect y="430" width="1200" height="190" fill={C.moss} />
        <rect y="620" width="1200" height="180" fill={C.deepGreen} />
        <line x1="0" y1="430" x2="1200" y2="430" stroke={C.paper} strokeWidth="1.5" opacity="0.55" />
        <g fill="none" stroke={C.mossLight} strokeWidth="1.4" opacity="0.4">
          <path d="M0 690c160-24 280 18 430 2s250-42 400-22 280 6 370-8" />
          <path d="M0 724c180-18 290 22 450 6s260-36 410-18 240 8 340-4" />
          <path d="M0 758c200-14 300 20 470 4s250-30 390-14 230 6 340-6" />
        </g>
        <line x1="1058" y1="70" x2="1058" y2="430" stroke={C.signal} strokeWidth="2" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-6">
          <p className="display-l text-ink">
            Field
            <br />
            Notes
          </p>
          <p className="meta text-ink/60">Vol. 03 — 2025</p>
        </div>
        <p className="meta text-ink/80">A journal of land &amp; place</p>
      </div>
    </>
  );
}

function FieldContour() {
  const paths = Array.from({ length: 13 }, (_, index) => {
    const radius = 70 + index * 34;
    const points = Array.from({ length: 48 }, (_, point) => {
      const angle = (point / 48) * Math.PI * 2;
      const wobble =
        Math.sin(angle * 3 + index * 0.7) * 16 +
        Math.cos(angle * 5 - index * 0.4) * 8;
      return [
        500 + Math.cos(angle) * (radius + wobble),
        640 + Math.sin(angle) * (radius * 0.82 + wobble),
      ] as const;
    });
    return (
      "M" +
      points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ") +
      " Z"
    );
  });

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.deepGreen} />
        <g fill="none" stroke={C.mossLight} strokeWidth="1.3">
          {paths.map((path, index) => (
            <path
              key={path.slice(0, 24) + index}
              d={path}
              opacity={index === 7 ? 0.95 : 0.42}
              stroke={index === 7 ? C.signalLight : C.mossLight}
            />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <p className="meta text-ink/60">Contour study</p>
        <div className="flex items-end justify-between gap-6">
          <p className="display-m text-ink">03</p>
          <p className="meta text-ink/50">Elevation / 240 m</p>
        </div>
      </div>
    </>
  );
}

function FieldHorizon() {
  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill={C.paperDeep} />
        <rect y="330" width="1200" height="210" fill={C.paperMid} />
        <rect y="540" width="1200" height="260" fill={C.moss} />
        <line x1="0" y1="540" x2="1200" y2="540" stroke={C.signal} strokeWidth="2" />
        <line x1="900" y1="80" x2="900" y2="540" stroke={C.ink} strokeWidth="1" opacity="0.25" />
        <circle cx="900" cy="540" r="4" fill={C.ink} opacity="0.4" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <p className="display-m max-w-[13ch] text-ink">
          The field is a record of time.
        </p>
        <div className="flex items-end justify-between gap-6">
          <p className="meta text-ink/60">Essay / 06</p>
          <p className="meta text-ink/60">Field Notes</p>
        </div>
      </div>
    </>
  );
}

function KilnCart() {
  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paperDeep} />
        <rect x="210" y="180" width="580" height="890" fill={C.paper} />
        <line x1="210" y1="180" x2="790" y2="180" stroke={C.ink} strokeWidth="2" />
        <rect x="270" y="250" width="92" height="92" fill={C.clay} />
        <ellipse cx="316" cy="296" rx="26" ry="30" fill={C.clayDark} opacity="0.85" />
        <g stroke={C.ink} strokeWidth="6" opacity="0.75">
          <line x1="396" y1="276" x2="700" y2="276" />
          <line x1="396" y1="306" x2="600" y2="306" />
        </g>
        <g stroke={C.ink} strokeWidth="1" opacity="0.25">
          <line x1="270" y1="400" x2="730" y2="400" />
          <line x1="270" y1="470" x2="730" y2="470" />
          <line x1="270" y1="540" x2="730" y2="540" />
        </g>
        <g stroke={C.ink} strokeWidth="5" opacity="0.55">
          <line x1="270" y1="424" x2="560" y2="424" />
          <line x1="660" y1="424" x2="700" y2="424" />
          <line x1="270" y1="494" x2="520" y2="494" />
          <line x1="680" y1="494" x2="700" y2="494" />
        </g>
        <line x1="270" y1="620" x2="730" y2="620" stroke={C.ink} strokeWidth="2" />
        <g stroke={C.ink} strokeWidth="8" opacity="0.85">
          <line x1="270" y1="680" x2="430" y2="680" />
          <line x1="650" y1="680" x2="730" y2="680" />
        </g>
        <rect x="270" y="860" width="460" height="92" fill={C.ink} />
        <line x1="330" y1="906" x2="520" y2="906" stroke={C.paper} strokeWidth="8" />
        <line x1="270" y1="1010" x2="730" y2="1010" stroke={C.ink} strokeWidth="1" opacity="0.2" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-6">
          <p className="meta text-ink/60">Cart — step 02</p>
          <p className="meta text-ink/60">Checkout</p>
        </div>
        <p className="meta text-ink/60">
          Two objects / One address / No account
        </p>
      </div>
    </>
  );
}

function MeridianPlan() {
  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paperMid} />
        <g stroke={C.ink} fill="none">
          <rect x="170" y="200" width="660" height="850" strokeWidth="12" />
          <line x1="500" y1="200" x2="500" y2="540" strokeWidth="8" />
          <line x1="170" y1="540" x2="500" y2="540" strokeWidth="8" />
          <line x1="500" y1="760" x2="830" y2="760" strokeWidth="8" />
          <line x1="660" y1="540" x2="660" y2="760" strokeWidth="8" />
          <path d="M500 540a74 74 0 0 1 74 74" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M574 614h-10M574 614v-10" strokeWidth="2" />
        </g>
        <g stroke={C.ink} strokeWidth="1" opacity="0.3">
          <line x1="170" y1="120" x2="830" y2="120" />
          <line x1="170" y1="110" x2="170" y2="130" />
          <line x1="830" y1="110" x2="830" y2="130" />
          <line x1="90" y1="200" x2="90" y2="1050" />
          <line x1="80" y1="200" x2="100" y2="200" />
          <line x1="80" y1="1050" x2="100" y2="1050" />
        </g>
        <g stroke={C.ink} strokeWidth="1.4" opacity="0.55">
          <line x1="540" y1="800" x2="620" y2="800" />
          <line x1="540" y1="820" x2="620" y2="820" />
          <line x1="540" y1="840" x2="620" y2="840" />
          <line x1="540" y1="860" x2="620" y2="860" />
          <line x1="540" y1="880" x2="620" y2="880" />
        </g>
        <circle cx="830" cy="760" r="5" fill={C.signal} />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink/60">
        <p className="meta">Plan / Level 01</p>
        <div className="flex items-end justify-between gap-6">
          <p className="meta">1:200</p>
          <p className="meta">04</p>
        </div>
      </div>
    </>
  );
}

function FieldContents() {
  const entries = [
    ["I", "The field"],
    ["II", "Water"],
    ["III", "Stone"],
    ["IV", "Weather"],
  ];

  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill={C.paperMid} />
        <g fill="none" stroke={C.moss} strokeWidth="1.2" opacity="0.55">
          <path d="M690 980c60-40 120-30 160 10s70 60 120 40" />
          <path d="M680 1020c70-44 136-30 176 12s72 62 130 40" />
          <path d="M670 1060c80-48 150-28 190 16s76 64 140 40" />
        </g>
        <line x1="110" y1="150" x2="890" y2="150" stroke={C.ink} strokeWidth="1.2" opacity="0.4" />
      </svg>
      <div className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-6">
          <p className="meta text-ink/60">Contents</p>
          <p className="meta text-ink/60">Vol. 03</p>
        </div>
        <div>
          <p className="display-l mb-6 text-ink">Contents</p>
          <ul className="max-w-[22rem]">
            {entries.map(([number, label], index) => (
              <li
                key={number}
                className="flex items-baseline gap-5 border-t border-ink/20 py-3"
              >
                <span className="meta w-6 text-ink/50">{number}</span>
                <span className="text-[1.05rem] tracking-[-0.01em] text-ink">
                  {label}
                </span>
                <span className="meta ml-auto text-ink/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

const art: Record<PlateVariant, () => React.JSX.Element> = {
  "relay-cover": RelayCover,
  "relay-flow": RelayFlow,
  "relay-ledger": RelayLedger,
  "relay-map": RelayMap,
  "kiln-cover": KilnCover,
  "kiln-rings": KilnRings,
  "kiln-shelf": KilnShelf,
  "kiln-cart": KilnCart,
  "meridian-cover": MeridianCover,
  "meridian-stair": MeridianStair,
  "meridian-facade": MeridianFacade,
  "meridian-plan": MeridianPlan,
  "field-cover": FieldCover,
  "field-contour": FieldContour,
  "field-horizon": FieldHorizon,
  "field-contents": FieldContents,
};

export function ProjectVisual({
  variant,
  alt,
  className = "",
  showLabels = true,
}: ProjectVisualProps) {
  const Art = art[variant];

  return (
    <div
      role="img"
      aria-label={alt}
      className={`grain relative isolate h-full w-full overflow-hidden ${
        showLabels ? "" : "[&>div.absolute]:hidden"
      } ${className}`}
    >
      <Art />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.16] [background-image:radial-gradient(rgba(255,255,255,0.9)_0.5px,transparent_0.6px)] [background-size:7px_7px] mix-blend-overlay"
      />
    </div>
  );
}
