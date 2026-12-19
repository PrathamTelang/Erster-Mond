import { ProjectVisual } from "@/components/visuals/project-visual";

type ProjectArtifactProps = {
  variant: "relay" | "meridian" | "field";
};

function BrowserFrame({
  url,
  dark = false,
  children,
}: {
  url: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden border ${
        dark ? "border-rule" : "border-ink/15"
      }`}
    >
      <div
        className={`flex h-9 items-center gap-3 border-b px-4 ${
          dark
            ? "border-rule bg-paper-mid text-ink"
            : "border-ink/30 bg-paper-mid text-ink"
        }`}
      >
        <span className="w-6" aria-hidden="true" />
        <span className="meta mx-auto text-[9px] tracking-[0.08em]">
          {url}
        </span>
        <span className="w-6" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}

function RelayArtifact() {
  return (
    <BrowserFrame url="relay.systems">
      <div className="bg-paper-deep">
        <video
          className="block w-full"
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
    <BrowserFrame url="meridian.studio" dark>
      <div className="bg-paper-deep text-ink">
        <div className="flex items-center justify-between border-b border-rule px-4 py-3 sm:px-5">
          <span className="text-[12px] uppercase tracking-[0.14em]">
            Meridian
          </span>
          <span className="meta hidden text-[8px] text-ink sm:block">
            Work / Practice / Contact
          </span>
          <span className="meta text-[8px] text-ink">Index</span>
        </div>

        <div className="grid grid-cols-[1.1fr_0.9fr] items-stretch">
          <div className="flex flex-col justify-between p-4 sm:p-6">
            <div>
              <p className="meta text-[8px] text-ink">Practice / 01</p>
              <p className="mt-3 text-[clamp(1rem,2.6vw,2.2rem)] leading-[0.98] tracking-[-0.03em]">
                Rooms
                <br />
                for living
              </p>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="max-w-[22ch] text-[8px] leading-relaxed text-ink sm:text-[9px]">
                A practice for buildings and the rooms between them.
              </p>
              <span className="meta whitespace-nowrap border-b border-ink/25 pb-1 text-[8px] text-ink">
                View work →
              </span>
            </div>
          </div>
          <div className="relative min-h-[150px] border-l border-rule sm:min-h-[190px]">
            <ProjectVisual
              variant="meridian-cover"
              alt="Meridian project plate"
              showLabels={false}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-rule px-4 py-3 sm:px-5">
          <span className="meta text-[7px] text-ink">
            Index of rooms / 01—06
          </span>
          <span className="meta text-[7px] text-ink">
            Selected work
          </span>
        </div>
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
    <BrowserFrame url="fieldnotes.journal">
      <div className="bg-paper-mid text-ink">
        <div className="flex items-end justify-between border-b border-black/15 px-4 pb-3 pt-4 sm:px-5">
          <span className="text-[13px] tracking-[-0.03em]">
            Field Notes
          </span>
          <span className="meta text-[8px] opacity-50">
            Vol. 03 / Contents
          </span>
        </div>

        <div className="grid grid-cols-[0.9fr_1.1fr] gap-4 p-4 sm:gap-6 sm:p-5">
          <ul>
            {entries.map(([number, label], index) => (
              <li
                key={number}
                className="flex items-baseline gap-3 border-b border-black/15 py-2"
              >
                <span className="meta text-[7px] opacity-40">{number}</span>
                <span className="text-[9px] sm:text-[11px]">{label}</span>
                <span className="meta ml-auto text-[7px] opacity-40">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
          <div className="relative aspect-[4/3] overflow-hidden">
            <ProjectVisual
              variant="field-horizon"
              alt="Field Notes horizon plate"
              showLabels={false}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/15 px-4 py-3 sm:px-5">
          <span className="meta text-[7px] opacity-45">
            A journal of land &amp; place
          </span>
          <span className="meta text-[7px] opacity-45">Issue 03</span>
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





