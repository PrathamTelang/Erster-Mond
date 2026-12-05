import { ProjectVisual } from "@/components/visuals/project-visual";

type ProjectArtifactProps = {
  variant: "relay" | "kiln" | "meridian" | "field";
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
            ? "border-rule bg-paper-mid text-ink/45"
            : "border-ink/10 bg-paper-mid text-ink/45"
        }`}
      >
        <span className="flex gap-1.5" aria-hidden="true">
          <span
            className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-ink/20" : "bg-ink/15"}`}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-ink/20" : "bg-ink/15"}`}
          />
          <span
            className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-ink/20" : "bg-ink/15"}`}
          />
        </span>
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
  const orders = [
    ["1042", "Kiln & Co.", "Paid", "â‚¬ 1,240"],
    ["1043", "Atelier North", "Paid", "â‚¬ 860"],
    ["1044", "Field Notes", "Review", "â‚¬ 2,100"],
    ["1045", "Meridian", "Paid", "â‚¬ 3,480"],
  ];

  return (
    <BrowserFrame url="relay.systems">
      <div className="bg-paper-deep text-ink">
        <div className="flex items-center justify-between border-b border-ink/10 px-4 py-3 sm:px-5">
          <span className="text-[13px] font-medium tracking-[-0.03em]">
            Relay
          </span>
          <span className="meta hidden text-[8px] text-graphite sm:block">
            Operations / Week 12
          </span>
          <span className="meta flex items-center gap-1.5 text-[8px] text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            Live
          </span>
        </div>

        <div className="grid grid-cols-[1.35fr_0.65fr]">
          <div className="border-r border-ink/10 p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="meta text-[8px] text-graphite">Open orders / 04</p>
              <p className="meta text-[8px] text-graphite">This week</p>
            </div>
            <ul className="mt-4">
              {orders.map(([id, customer, status, total]) => {
                const exception = status === "Review";
                return (
                  <li
                    key={id}
                    className={`grid grid-cols-[auto_1fr_auto] items-baseline gap-3 border-t border-ink/10 py-2.5 ${
                      exception ? "bg-signal/[0.06]" : ""
                    }`}
                  >
                    <span className="meta text-[7px] text-graphite">{id}</span>
                    <span className="text-[9px] sm:text-[10px]">{customer}</span>
                    <span
                      className={`meta text-[7px] ${
                        exception ? "text-signal" : "text-graphite"
                      }`}
                    >
                      {status}
                    </span>
                    <span className="meta col-start-3 text-[7px] text-graphite">
                      {total}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="p-4 sm:p-5">
            <p className="meta text-[8px] text-graphite">Order 1044</p>
            <p className="mt-2 text-[clamp(0.8rem,1.7vw,1.2rem)] leading-[1.05] tracking-[-0.03em]">
              Field
              <br />
              Notes
            </p>
            <div className="mt-4 space-y-3">
              {[
                ["Order", "Received"],
                ["Stock", "Reserved"],
                ["Invoice", "Review"],
                ["Dispatch", "Pending"],
              ].map(([label, status], index) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      index === 2 ? "bg-signal" : "bg-ink/15"
                    }`}
                  />
                  <span className="meta text-[7px] text-graphite">{label}</span>
                  <span
                    className={`meta ml-auto text-[7px] ${
                      index === 2 ? "text-signal" : "text-ink/60"
                    }`}
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
            <span className="mt-4 inline-block bg-ink px-3 py-1.5 text-[8px] uppercase tracking-[0.12em] text-paper">
              Review invoice
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 px-4 py-3 sm:px-5">
          <span className="meta text-[7px] text-graphite">
            One source of truth / Shop + Stock + Ledger
          </span>
          <span className="meta text-[7px] text-graphite">Concept</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function KilnArtifact() {
  return (
    <BrowserFrame url="kilnandco.studio">
      <div className="bg-paper-deep text-ink">
        <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 sm:px-5">
          <span className="text-[13px] font-medium tracking-[-0.03em]">
            Kiln &amp; Co.
          </span>
          <span className="meta hidden text-[8px] opacity-60 sm:block">
            Shop / Journal / About
          </span>
          <span className="meta text-[8px] opacity-60">Cart (2)</span>
        </div>

        <div className="grid grid-cols-2 gap-4 p-4 sm:gap-6 sm:p-5">
          <div className="relative aspect-[4/5] overflow-hidden">
            <ProjectVisual
              variant="kiln-rings"
              alt="Tenmoku bowl plate"
              showLabels={false}
            />
          </div>
          <div className="flex flex-col justify-center">
            <p className="meta text-[8px] opacity-50">
              Stoneware / Tenmoku
            </p>
            <p className="mt-2 text-[clamp(0.95rem,2.2vw,1.9rem)] leading-[1.05] tracking-[-0.03em]">
              Tenmoku
              <br />
              bowl
            </p>
            <p className="mt-2 max-w-[26ch] text-[9px] leading-relaxed opacity-65 sm:text-[10px]">
              Thrown by hand in small batches. Glaze and weight vary slightly
              from piece to piece.
            </p>
            <p className="mt-3 text-[10px] sm:text-[11px]">â‚¬ 84</p>
            <span className="mt-3 inline-block w-fit bg-ink px-3 py-1.5 text-[8px] uppercase tracking-[0.12em] text-paper">
              Add to cart
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-black/10 px-4 py-3 sm:px-5">
          {[
            ["Object", "Tenmoku bowl"],
            ["Maker", "Studio batch 04"],
            ["Care", "Hand wash"],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="meta text-[7px] opacity-40">{label}</p>
              <p className="mt-1 text-[8px] opacity-70 sm:text-[9px]">{value}</p>
            </div>
          ))}
        </div>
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
          <span className="meta hidden text-[8px] text-ink/45 sm:block">
            Work / Practice / Contact
          </span>
          <span className="meta text-[8px] text-ink/45">Index</span>
        </div>

        <div className="grid grid-cols-[1.1fr_0.9fr] items-stretch">
          <div className="flex flex-col justify-between p-4 sm:p-6">
            <div>
              <p className="meta text-[8px] text-ink/40">Practice / 01</p>
              <p className="mt-3 text-[clamp(1rem,2.6vw,2.2rem)] leading-[0.98] tracking-[-0.03em]">
                Rooms
                <br />
                for living
              </p>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="max-w-[22ch] text-[8px] leading-relaxed text-ink/55 sm:text-[9px]">
                A practice for buildings and the rooms between them.
              </p>
              <span className="meta whitespace-nowrap border-b border-ink/25 pb-1 text-[8px] text-ink/75">
                View work â†’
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
          <span className="meta text-[7px] text-ink/40">
            Index of rooms / 01â€”06
          </span>
          <span className="meta text-[7px] text-ink/40">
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
          : variant === "kiln"
            ? "Preview of the Kiln & Co. storefront concept"
            : variant === "meridian"
              ? "Preview of the Meridian architecture concept"
              : "Preview of the Field Notes journal concept"
      }
      className="w-full"
    >
      {variant === "relay" ? <RelayArtifact /> : null}
      {variant === "kiln" ? <KilnArtifact /> : null}
      {variant === "meridian" ? <MeridianArtifact /> : null}
      {variant === "field" ? <FieldArtifact /> : null}
    </div>
  );
}


