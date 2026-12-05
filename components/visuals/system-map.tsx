const nodes = [
  {
    key: "surface",
    x: 208,
    y: 118,
    label: "Surface",
    title: "Website",
    detail: "Design + development",
  },
  {
    key: "records",
    x: 992,
    y: 134,
    label: "Records",
    title: "Business data",
    detail: "CRM · ERP · ledgers",
  },
  {
    key: "platform",
    x: 208,
    y: 442,
    label: "Platform",
    title: "Infrastructure",
    detail: "Hosting · performance",
  },
  {
    key: "people",
    x: 992,
    y: 426,
    label: "People",
    title: "Team",
    detail: "Handover · docs",
  },
] as const;

const paths = [
  {
    d: "M296 148h96v92h128",
    label: "content",
    lx: 424,
    ly: 224,
  },
  {
    d: "M904 164h-96v96h-128",
    label: "API",
    lx: 812,
    ly: 244,
  },
  {
    d: "M296 412h96v-92h128",
    label: "deploy",
    lx: 424,
    ly: 336,
  },
  {
    d: "M904 396h-96v-76h-128",
    label: "review",
    lx: 812,
    ly: 336,
  },
] as const;

/**
 * A coded map of the systems around a website. It is an argument about how
 * the work fits together, not a claim about any client's architecture.
 */
export function SystemMap() {
  return (
    <div className="relative">
      <svg
        viewBox="0 0 1200 560"
        className="hidden w-full text-ink md:block"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1" opacity="0.16">
          <line x1="0" y1="280" x2="1200" y2="280" />
          <line x1="600" y1="0" x2="600" y2="560" />
        </g>

        <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.45">
          {paths.map((path) => (
            <path key={path.d} d={path.d} />
          ))}
        </g>

        <g stroke="currentColor" strokeWidth="1.6" opacity="0.7">
          {paths.map((path) => (
            <line
              key={`${path.d}-marker`}
              x1={path.lx - 7}
              y1={path.ly}
              x2={path.lx + 7}
              y2={path.ly}
            />
          ))}
        </g>

        <text
          x="600"
          y="268"
          fill="currentColor"
          fontFamily="var(--font-jetbrains), monospace"
          letterSpacing="2.4"
          fontSize="12"
          textAnchor="middle"
          opacity="0.5"
        >
          ONE
        </text>
        <text
          x="600"
          y="302"
          fill="currentColor"
          fontFamily="var(--font-sans), sans-serif"
          letterSpacing="-0.5"
          fontSize="30"
          textAnchor="middle"
        >
          System
        </text>
        <text
          x="600"
          y="356"
          fill="currentColor"
          fontFamily="var(--font-jetbrains), monospace"
          letterSpacing="2.4"
          fontSize="11"
          textAnchor="middle"
          opacity="0.45"
        >
          MANY SEAMS
        </text>

        {nodes.map((node) => (
          <g key={node.key} stroke="currentColor" fill="none">
            <line
              x1={node.x - 8}
              y1={node.y}
              x2={node.x + 8}
              y2={node.y}
              strokeWidth="1.6"
              opacity="0.8"
            />
            <line
              x1={node.x}
              y1={node.y - 8}
              x2={node.x}
              y2={node.y - 34}
              strokeWidth="1"
              opacity="0.4"
            />
          </g>
        ))}

        {nodes.map((node) => {
          const align = node.x < 600 ? "start" : "end";
          return (
            <g
              key={`${node.key}-text`}
              fill="currentColor"
              fontFamily="var(--font-jetbrains), monospace"
              letterSpacing="2"
            >
              <text
                x={node.x}
                y={node.y - 48}
                fontSize="12"
                opacity="0.5"
                textAnchor={align}
              >
                {node.label.toUpperCase()}
              </text>
              <text
                x={node.x}
                y={node.y + 48}
                fontSize="22"
                fontFamily="var(--font-sans), sans-serif"
                letterSpacing="-0.5"
                textAnchor={align}
              >
                {node.title}
              </text>
              <text
                x={node.x}
                y={node.y + 68}
                fontSize="11"
                opacity="0.5"
                textAnchor={align}
              >
                {node.detail.toUpperCase()}
              </text>
            </g>
          );
        })}

        <g
          fill="currentColor"
          fontFamily="var(--font-jetbrains), monospace"
          letterSpacing="1.6"
          opacity="0.45"
        >
          {paths.map((path) => (
            <text
              key={`${path.d}-label`}
              x={path.lx}
              y={path.ly - 14}
              fontSize="10"
              textAnchor="middle"
            >
              {path.label.toUpperCase()}
            </text>
          ))}
        </g>
      </svg>

      <div className="grid gap-px border border-rule bg-rule md:hidden">
        <div className="bg-paper-deep p-5">
          <p className="meta text-graphite">Centre</p>
          <p className="display-m mt-2">One system</p>
          <p className="meta mt-2 text-graphite">
            site · product · records
          </p>
        </div>
        {nodes.map((node) => (
          <div key={node.key} className="bg-paper-deep p-5">
            <p className="meta text-graphite">{node.label}</p>
            <p className="mt-3 text-[1.25rem] tracking-[-0.02em]">
              {node.title}
            </p>
            <p className="meta mt-1 text-graphite">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
