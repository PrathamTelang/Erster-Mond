import { ProjectVisual } from "@/components/visuals/project-visual";

type ProjectArtifactProps = {
  variant: "relay" | "meridian" | "field";
};

function BrowserFrame({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <div className="aspect-[16/10] w-full rounded-xl border border-white/10 bg-[#0d0d0f] p-2.5 md:p-4">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a]">
        <div className="flex h-8 shrink-0 items-center justify-center border-b border-white/10 bg-[#141416] px-4 sm:h-9">
          <span className="meta text-[9px] tracking-[0.14em] text-ink">
            {url}
          </span>
        </div>
        <div className="relative min-h-0 flex-1 overflow-hidden bg-[#0a0a0a]">
          {children}
        </div>
      </div>
    </div>
  );
}

function RelayArtifact() {
  return (
    <BrowserFrame url="RELAY.SYSTEMS">
      <div className="h-full w-full bg-[#0a0a0a]">
        <video
          className="h-full w-full object-contain"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Relay operations system demo"
        >
          <source src="/assets/relay/relay.mp4" type="video/mp4" />
        </video>
      </div>
    </BrowserFrame>
  );
}

function MeridianArtifact() {
  return (
    <BrowserFrame url="MERIDIAN.STUDIO">
      <div className="h-full w-full bg-[#0a0a0a]">
        <video
          className="h-full w-full object-contain"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Meridian architecture concept demo"
        >
          <source src="/assets/meridian/meridian.mp4" type="video/mp4" />
        </video>
      </div>
    </BrowserFrame>
  );
}

function FieldArtifact() {
  const entries = [
    ["I", "The field"],
    ["II", "Water"],
    ["III", "Stone"],
    ["IV", "Weather"],
  ];

  return (
    <BrowserFrame url="FIELDNOTES.JOURNAL">
      <div className="flex h-full flex-col bg-[#141416] text-ink">
        <div className="flex h-8 shrink-0 items-end justify-between border-b border-white/10 px-4 sm:h-10 sm:px-5">
          <span className="text-[13px] tracking-[-0.03em]">Field Notes</span>
          <span className="meta text-[8px] opacity-60">Vol. 03 / Contents</span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[0.9fr_1.1fr] gap-4 p-4 sm:gap-6 sm:p-5">
          <ul className="min-h-0">
            {entries.map(([number, label], index) => (
              <li
                key={number}
                className="flex items-baseline gap-3 border-b border-white/10 py-1.5"
              >
                <span className="meta text-[7px] opacity-50">{number}</span>
                <span className="text-[9px] sm:text-[11px]">{label}</span>
                <span className="meta ml-auto text-[7px] opacity-50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
          <div className="relative h-full min-h-0 overflow-hidden">
            <ProjectVisual
              variant="field-horizon"
              alt="Field Notes horizon plate"
              showLabels={false}
            />
          </div>
        </div>

        <div className="flex h-8 shrink-0 items-center justify-between border-t border-white/10 px-4 sm:h-10 sm:px-5">
          <span className="meta text-[7px] opacity-60">
            A journal of land &amp; place
          </span>
          <span className="meta text-[7px] opacity-60">Issue 03</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectArtifact({ variant }: ProjectArtifactProps) {
  return (
    <div
      role="img"
      aria-label={
        variant === "relay"
          ? "Preview of the Relay operations system concept"
          : variant === "meridian"
            ? "Preview of the Meridian architecture concept"
            : "Preview of the Field Notes journal concept"
      }
      className="w-full"
    >
      {variant === "relay" ? <RelayArtifact /> : null}
      {variant === "meridian" ? <MeridianArtifact /> : null}
      {variant === "field" ? <FieldArtifact /> : null}
    </div>
  );
}
