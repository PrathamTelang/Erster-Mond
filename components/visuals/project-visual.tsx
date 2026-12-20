import { AurelVideo } from "@/components/aurel/aurel-video";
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
    <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    >
      <source src="/assets/relay/relay.mp4" type="video/mp4" />
    </video>
  );
}

/** UI captures sit on a mat so no edge or label is ever sliced off. */
function UiCapture({ src }: { src: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0d0d0f] p-4 md:p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function RelayFlow() {
  return <UiCapture src="/assets/relay/ExceptionHandling.png" />;
}

function RelayLedger() {
  return <UiCapture src="/assets/relay/One%20exception.png" />;
}

function RelayMap() {
  return <UiCapture src="/assets/relay/Integrations%20as%20plumbing.png" />;
}

const A = {
  steel: "#8d8d8d",
  steelDark: "#4c4c4c",
  chrome: "#e8e8e8",
  walnut: "#6d4c35",
  walnutLight: "#9a7355",
  line: "#242424",
};

/** Front elevation of the Aurel machine, drawn once and reused across plates. */
function AurelMachine() {
  return (
    <g>
      <ellipse cx="500" cy="542" rx="430" ry="18" fill="#000000" opacity="0.55" />
      <rect x="65" y="70" width="870" height="40" fill={A.steel} />
      <rect x="65" y="70" width="870" height="8" fill={A.chrome} opacity="0.8" />
      <rect x="35" y="110" width="930" height="410" fill={A.steelDark} />
      <rect x="35" y="110" width="92" height="410" fill={A.walnut} />
      <rect x="873" y="110" width="92" height="410" fill={A.walnut} />
      <path d="M52 130v370M68 130v370M910 130v370M926 130v370" stroke={A.walnutLight} strokeWidth="1.5" opacity="0.5" />
      <rect x="127" y="110" width="746" height="410" fill={A.steel} />
      <path d="M127 150h746M127 470h746" stroke={A.chrome} strokeWidth="1" opacity="0.3" />

      <g>
        <circle cx="300" cy="186" r="30" fill="#111111" stroke={A.chrome} strokeWidth="4" />
        <circle cx="300" cy="186" r="22" fill={A.chrome} />
        <path d="M300 186l14-10" stroke="#111111" strokeWidth="2.5" />
        <circle cx="700" cy="186" r="30" fill="#111111" stroke={A.chrome} strokeWidth="4" />
        <circle cx="700" cy="186" r="22" fill={A.chrome} />
        <path d="M700 186l-12-12" stroke="#111111" strokeWidth="2.5" />
      </g>

      <g>
        <rect x="250" y="252" width="100" height="116" rx="4" fill="#3a3a3a" />
        <circle cx="300" cy="300" r="48" fill={A.chrome} />
        <circle cx="300" cy="300" r="36" fill="#5c5c5c" />
        <circle cx="300" cy="300" r="26" fill={A.chrome} opacity="0.65" />
        <path d="M300 320v44" stroke={A.chrome} strokeWidth="9" strokeLinecap="round" />
        <path d="M300 364l-30 26" stroke={A.walnut} strokeWidth="14" strokeLinecap="round" />

        <rect x="650" y="252" width="100" height="116" rx="4" fill="#3a3a3a" />
        <circle cx="700" cy="300" r="48" fill={A.chrome} />
        <circle cx="700" cy="300" r="36" fill="#5c5c5c" />
        <circle cx="700" cy="300" r="26" fill={A.chrome} opacity="0.65" />
        <path d="M700 320v44" stroke={A.chrome} strokeWidth="9" strokeLinecap="round" />
        <path d="M700 364l30 26" stroke={A.walnut} strokeWidth="14" strokeLinecap="round" />
      </g>

      <g>
        <circle cx="178" cy="230" r="20" fill={A.chrome} />
        <path d="M178 248v212" stroke={A.chrome} strokeWidth="9" />
        <path d="M178 460l26 16" stroke={A.chrome} strokeWidth="7" />
        <circle cx="822" cy="230" r="20" fill={A.chrome} />
        <path d="M822 248v212" stroke={A.chrome} strokeWidth="9" />
        <path d="M822 460l-26 16" stroke={A.chrome} strokeWidth="7" />
      </g>

      <rect x="248" y="462" width="504" height="22" fill="#232323" />
      <path d="M268 473h464" stroke={A.chrome} strokeWidth="2" opacity="0.5" />
      <rect x="88" y="520" width="46" height="20" fill="#1a1a1a" />
      <rect x="866" y="520" width="46" height="20" fill="#1a1a1a" />
    </g>
  );
}

function AurelCover() {
  return (
    <>
      <AurelVideo>
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="aurel-hero-ground" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#141414" />
              <stop offset="1" stopColor="#050505" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#aurel-hero-ground)" />
          <line x1="90" y1="740" x2="1510" y2="740" stroke={A.steel} strokeWidth="1" opacity="0.35" />
          <g transform="translate(320 120) scale(0.96)">
            <AurelMachine />
          </g>
        </svg>
      </AurelVideo>
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,2.6vw,2.5rem)] text-ink">
        <div className="flex items-start justify-between gap-6">
          <p className="meta">Concept — 2026</p>
          <p className="meta hidden text-right sm:block">Product design / Art direction</p>
        </div>
        <div className="flex items-end justify-between gap-6">
          <p className="display-l">AUREL</p>
          <p className="meta max-w-[18ch] text-right leading-relaxed">
            Espresso machine. Two group heads. 75 cm wide.
          </p>
        </div>
      </div>
    </>
  );
}

function AurelHome() {
  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill="#0c0c0c" />
        <rect width="1200" height="560" fill="#151515" />
        <rect x="90" y="70" width="340" height="350" fill="#1e1e1e" />
        <line x1="260" y1="70" x2="260" y2="420" stroke="#0c0c0c" strokeWidth="8" />
        <line x1="90" y1="245" x2="430" y2="245" stroke="#0c0c0c" strokeWidth="8" />
        <rect y="560" width="1200" height="240" fill="#1a1a1a" />
        <line x1="0" y1="560" x2="1200" y2="560" stroke={A.steel} strokeWidth="2" opacity="0.6" />
        <g transform="translate(300 45) scale(0.58)">
          <AurelMachine />
        </g>
        <g transform="translate(940 430)">
          <ellipse cx="80" cy="112" rx="72" ry="10" fill="#000000" opacity="0.5" />
          <circle cx="80" cy="72" r="52" fill={A.chrome} />
          <circle cx="80" cy="72" r="38" fill="#2b1a10" />
          <path d="M132 62c34 0 34 30 0 30" fill="none" stroke={A.chrome} strokeWidth="8" />
        </g>
      </svg>
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <p className="meta">Aurel / At home</p>
        <p className="display-m max-w-[12ch]">Made for daily use.</p>
      </div>
    </>
  );
}

function AurelDetails() {
  return (
    <>
      <svg
        viewBox="0 0 1000 1250"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1250" fill="#0d0d0d" />
        <Grid width={1000} height={1250} step={125} opacity={0.06} color={A.chrome} />
        <g transform="translate(-170 180) scale(1.34)">
          <rect x="127" y="110" width="746" height="410" fill={A.steel} />
          <circle cx="300" cy="300" r="112" fill={A.chrome} />
          <circle cx="300" cy="300" r="86" fill="#5c5c5c" />
          <circle cx="300" cy="300" r="58" fill={A.chrome} opacity="0.7" />
          <circle cx="700" cy="300" r="112" fill={A.chrome} />
          <circle cx="700" cy="300" r="86" fill="#5c5c5c" />
          <circle cx="700" cy="300" r="58" fill={A.chrome} opacity="0.7" />
          <path d="M300 300v96M700 300v96" stroke={A.chrome} strokeWidth="18" strokeLinecap="round" />
          <path d="M300 396l-82 70M700 396l82 70" stroke={A.walnut} strokeWidth="30" strokeLinecap="round" />
          <line x1="127" y1="470" x2="873" y2="470" stroke={A.chrome} strokeWidth="2" opacity="0.5" />
        </g>
        <line x1="70" y1="1100" x2="930" y2="1100" stroke={A.chrome} strokeWidth="1" opacity="0.25" />
      </svg>
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <p className="meta">Aurel / Detail</p>
        <div className="flex items-end justify-between gap-6">
          <p className="display-m">Group heads</p>
          <p className="meta">01 / 05</p>
        </div>
      </div>
    </>
  );
}

function AurelInUse() {
  const panels = [
    { x: 0, y: 0, fill: "#1a1a1a", content: "beans" },
    { x: 500, y: 0, fill: "#101010", content: "preparation" },
    { x: 0, y: 500, fill: "#0d0d0d", content: "pour" },
    { x: 500, y: 500, fill: "#181818", content: "cup" },
  ] as const;

  return (
    <>
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1000" height="1000" fill="#050505" />
        {panels.map((panel) => (
          <g key={panel.content} transform={`translate(${panel.x} ${panel.y})`}>
            <rect x="10" y="10" width="480" height="480" fill={panel.fill} />
            {panel.content === "beans" ? (
              <g fill={A.walnut} stroke={A.walnutLight} strokeWidth="2">
                <ellipse cx="190" cy="250" rx="66" ry="42" transform="rotate(-24 190 250)" />
                <ellipse cx="310" cy="310" rx="62" ry="40" transform="rotate(32 310 310)" />
                <ellipse cx="240" cy="370" rx="58" ry="38" transform="rotate(-8 240 370)" />
                <path d="M190 250l-8-36M310 310l22-32M240 370l-30-20" stroke={A.walnutLight} strokeWidth="3" fill="none" />
              </g>
            ) : null}
            {panel.content === "preparation" ? (
              <g>
                <circle cx="250" cy="210" r="74" fill="none" stroke={A.chrome} strokeWidth="3" opacity="0.6" />
                <rect x="140" y="300" width="220" height="130" rx="10" fill={A.steel} />
                <circle cx="250" cy="330" r="34" fill={A.chrome} />
                <path d="M250 364v42" stroke={A.chrome} strokeWidth="10" />
              </g>
            ) : null}
            {panel.content === "pour" ? (
              <g>
                <rect x="205" y="120" width="90" height="120" fill={A.steel} />
                <path d="M250 240v90" stroke="#c89a5c" strokeWidth="8" />
                <path d="M176 330h148l-20 100H196Z" fill={A.chrome} opacity="0.8" />
                <path d="M176 330h148" stroke="#ffffff" strokeWidth="3" />
              </g>
            ) : null}
            {panel.content === "cup" ? (
              <g>
                <circle cx="250" cy="290" r="92" fill={A.chrome} opacity="0.9" />
                <circle cx="250" cy="290" r="68" fill="#2b1a10" />
                <path d="M342 270c52 0 52 46 0 46" fill="none" stroke={A.chrome} strokeWidth="12" />
                <line x1="110" y1="410" x2="390" y2="410" stroke={A.steel} strokeWidth="2" opacity="0.6" />
              </g>
            ) : null}
          </g>
        ))}
      </svg>
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <p className="meta">Aurel / In use</p>
        <p className="display-m max-w-[14ch]">From beans to cup.</p>
      </div>
    </>
  );
}

function AurelMaterials() {
  const bands = [
    { fill: A.steel, label: "Brushed steel", lines: 22 },
    { fill: A.walnut, label: "Walnut", lines: 14 },
    { fill: A.chrome, label: "Chrome", lines: 8 },
  ];

  return (
    <>
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="1200" height="800" fill="#0a0a0a" />
        {bands.map((band, index) => (
          <g key={band.label} transform={`translate(${index * 400} 0)`}>
            <rect width="400" height="800" fill={band.fill} />
            {Array.from({ length: band.lines }, (_, line) => (
              <line
                key={line}
                x1={20 + (line % 4) * 8}
                y1={(line * 800) / band.lines}
                x2={380 - (line % 3) * 10}
                y2={(line * 800) / band.lines + 6}
                stroke="#000000"
                strokeWidth="1"
                opacity="0.16"
              />
            ))}
            <line x1="0" y1="0" x2="0" y2="800" stroke="#000000" strokeWidth="2" opacity="0.5" />
          </g>
        ))}
      </svg>
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <p className="meta">Aurel / Materials</p>
        <p className="display-m max-w-[12ch] mix-blend-difference">
          Steel. Walnut. Chrome.
        </p>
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
        <div className="flex items-start justify-between gap-4">
          <p className="display-m tracking-[-0.02em]">Meridian</p>
          <p className="meta text-ink">Architecture / 2025</p>
        </div>
        <div className="flex items-end justify-between gap-6 bg-paper/90 px-3 py-2">
          <p className="meta max-w-[18ch] leading-relaxed text-ink">
            A practice for buildings and the rooms between them.
          </p>
          <p className="meta text-ink">01 — Practice</p>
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-6">
          <p className="display-l text-ink">
            Field
            <br />
            Notes
          </p>
          <p className="meta text-ink">Vol. 03 — 2025</p>
        </div>
        <p className="meta text-ink">A journal of land &amp; place</p>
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <p className="meta text-ink">Contour study</p>
        <div className="flex items-end justify-between gap-6">
          <p className="display-m text-ink">03</p>
          <p className="meta text-ink">Elevation / 240 m</p>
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <p className="display-m max-w-[13ch] text-ink">
          The field is a record of time.
        </p>
        <div className="flex items-end justify-between gap-6">
          <p className="meta text-ink">Essay / 06</p>
          <p className="meta text-ink">Field Notes</p>
        </div>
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)] text-ink">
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
      <div data-visual-label className="absolute inset-0 z-[3] flex flex-col justify-between p-[clamp(1rem,3vw,2.25rem)]">
        <div className="flex items-start justify-between gap-6">
          <p className="meta text-ink">Contents</p>
          <p className="meta text-ink">Vol. 03</p>
        </div>
        <div>
          <p className="display-l mb-6 text-ink">Contents</p>
          <ul className="max-w-[22rem]">
            {entries.map(([number, label], index) => (
              <li
                key={number}
                className="flex items-baseline gap-5 border-t border-ink/20 py-3"
              >
                <span className="meta w-6 text-ink">{number}</span>
                <span className="text-[1.05rem] tracking-[-0.01em] text-ink">
                  {label}
                </span>
                <span className="meta ml-auto text-ink">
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
  "aurel-cover": AurelCover,
  "aurel-home": AurelHome,
  "aurel-details": AurelDetails,
  "aurel-in-use": AurelInUse,
  "aurel-materials": AurelMaterials,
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
        showLabels ? "" : "[&_[data-visual-label]]:hidden"
      } ${className}`}
    >
      <Art />
    </div>
  );
}



