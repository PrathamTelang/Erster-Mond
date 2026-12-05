export type ProjectKind = "Client" | "Concept" | "Experiment";

export type PlateVariant =
  | "relay-cover"
  | "relay-flow"
  | "relay-ledger"
  | "relay-map"
  | "kiln-cover"
  | "kiln-rings"
  | "kiln-shelf"
  | "kiln-cart"
  | "meridian-cover"
  | "meridian-stair"
  | "meridian-facade"
  | "meridian-plan"
  | "field-cover"
  | "field-contour"
  | "field-horizon"
  | "field-contents";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  year: string;
  disciplines: string[];
  role: string;
  premise: string;
  summary: string;
  cover: { variant: PlateVariant; alt: string };
  context: string[];
  approach: {
    title: string;
    body: string;
    variant: PlateVariant;
    alt: string;
  }[];
  build: {
    intro: string;
    facts: { label: string; value: string }[];
    notes: string[];
  };
  artifact: "relay" | "kiln" | "meridian" | "field";
  gallery: { variant: PlateVariant; alt: string; index: string; label: string }[];
  credits: { label: string; value: string }[];
};

/**
 * Concept projects are exactly that: self-initiated studies, clearly labelled
 * as concepts throughout the site. No client, result, award or testimonial is
 * claimed. New work can be added here without touching presentation code.
 */
export const projects: Project[] = [
  {
    slug: "relay",
    title: "Relay",
    kind: "Concept",
    year: "2026",
    disciplines: ["Custom software", "Automation", "Integrations"],
    role: "Product design and engineering",
    premise:
      "An operations layer for a small manufacturer, built around the work rather than another dashboard.",
    summary:
      "Orders, stock, invoicing and delivery connected in one calm system.",
    cover: {
      variant: "relay-cover",
      alt: "Concept cover for Relay: a typographic system map with connected nodes on a black field.",
    },
    context: [
      "A small manufacturer does not need another dashboard. It needs one place where an order, a stock movement and an invoice agree with each other. Most of the day is lost in the gaps between three tools that each hold a slightly different version of the truth.",
      "Relay is a self-initiated concept for the operational layer between the shop, the workshop and the books. It treats automation as a sequence of visible decisions rather than a black box, and it is designed around exceptions: the ordinary work should pass through quietly.",
    ],
    approach: [
      {
        title: "One source of truth",
        body: "Orders, stock and invoices share one model. The interface shows the consequence of a change before it is committed, so the person making it can see what else moves.",
        variant: "relay-flow",
        alt: "A vertical order-to-invoice flow with four numbered stages and one exception highlighted.",
      },
      {
        title: "Exceptions, not dashboards",
        body: "The default view is quiet. Anything that needs a person rises to the top with the reason and the next action attached. Routine work stays out of the way.",
        variant: "relay-ledger",
        alt: "A typographic ledger of order rows with one exception highlighted.",
      },
      {
        title: "Integrations as plumbing",
        body: "The shop, the workshop and the books stay connected through typed APIs, retries and a log written for humans. When a connection fails, it says where and why.",
        variant: "relay-map",
        alt: "A system map connecting shop, stock, ledger and courier nodes.",
      },
    ],
    build: {
      intro:
        "A concept for a small operations product: one data model, a visible workflow, and integrations that fail loudly enough to be fixed.",
      facts: [
        { label: "Scope", value: "Product design, workflow model, integration architecture" },
        { label: "Stack", value: "TypeScript, Postgres, queue workers, typed APIs" },
        { label: "Status", value: "Concept — not a live system" },
      ],
      notes: [
        "The product model treats an order, a stock movement and an invoice as views of the same event.",
        "Automation runs as a queue with retries, dead-letter handling and a human review step.",
        "The interface is deliberately quiet: exceptions surface, routine work stays out of the way.",
      ],
    },
    artifact: "relay",
    gallery: [
      {
        variant: "relay-flow",
        alt: "Order-to-invoice flow with four numbered stages and one exception.",
        index: "01",
        label: "Order flow",
      },
      {
        variant: "relay-map",
        alt: "Integration map with shop, stock, ledger and courier nodes.",
        index: "02",
        label: "Integration map",
      },
    ],
    credits: [
      { label: "Type", value: "Archivo, Instrument Serif, JetBrains Mono" },
      { label: "Design and build", value: "Erster Mond" },
      { label: "Status", value: "Self-initiated concept" },
    ],
  },
  {
    slug: "kiln-and-co",
    title: "Kiln & Co.",
    kind: "Concept",
    year: "2026",
    disciplines: ["Art direction", "Commerce", "Development"],
    role: "Design and build",
    premise:
      "A ceramics studio's shop, arranged like a room rather than a catalogue.",
    summary:
      "A storefront concept where objects are given space, light and a little silence.",
    cover: {
      variant: "kiln-cover",
      alt: "Concept cover for Kiln & Co. showing three ceramic vessels on a pale grey field with a dark clay panel.",
    },
    context: [
      "Craft commerce usually behaves like inventory: a grid of thumbnails, a price, a button. The objects deserve better. This concept reimagines a small ceramics studio's shop as a quiet room — one object at a time, shown at the scale it would occupy on a table.",
      "It is a self-initiated study in slowing down a purchase without hiding the practical path to it: a clear product page, a two-step cart, a receipt.",
    ],
    approach: [
      {
        title: "Object before grid",
        body: "Product pages open on a single full-height composition. Weight, glaze and maker arrive as a short note; specifications appear only when asked for.",
        variant: "kiln-rings",
        alt: "Concentric thrown rings in white on a graphite field.",
      },
      {
        title: "An uneven rhythm",
        body: "A two-column index with deliberate offsets and 3:4 crops. Nothing lines up so neatly that the eye stops moving.",
        variant: "kiln-shelf",
        alt: "A shelf study of six small vessels in two rows on a pale grey field.",
      },
      {
        title: "Checkout without theatre",
        body: "A two-step cart, no account required, and a confirmation that reads like a receipt rather than a celebration.",
        variant: "kiln-cart",
        alt: "A receipt-like checkout composition with an object thumbnail, item rows and a dark payment button.",
      },
    ],
    build: {
      intro:
        "A static storefront prototype: product data, cart state and a checkout flow built to test how little interface the objects actually need.",
      facts: [
        { label: "Scope", value: "Identity, storefront, product system" },
        { label: "Stack", value: "Next.js, TypeScript, headless product model" },
        { label: "Status", value: "Concept — not a live store" },
      ],
      notes: [
        "Product art is treated as the primary content type, with art-directed crops at each breakpoint.",
        "The cart and checkout were prototyped as a two-step flow with no account requirement.",
        "Motion is limited to page-level reveals and a single product transition.",
      ],
    },
    artifact: "kiln",
    gallery: [
      {
        variant: "kiln-rings",
        alt: "Rim study: concentric white ellipses on a graphite field.",
        index: "01",
        label: "Rim study",
      },
      {
        variant: "kiln-shelf",
        alt: "Shelf arrangement: six vessel silhouettes across two shelves.",
        index: "02",
        label: "Shelf arrangement",
      },
    ],
    credits: [
      { label: "Type", value: "Archivo, Instrument Serif, JetBrains Mono" },
      { label: "Design and build", value: "Erster Mond" },
      { label: "Status", value: "Self-initiated concept" },
    ],
  },
  {
    slug: "meridian",
    title: "Meridian",
    kind: "Concept",
    year: "2025",
    disciplines: ["Identity", "Web design", "Development"],
    role: "Design and build",
    premise:
      "An architecture practice's site as a sequence of precise rooms.",
    summary: "One project, one view, one idea at a time.",
    cover: {
      variant: "meridian-cover",
      alt: "Concept cover for Meridian: a stepped architectural form in pale concrete on a near-black field.",
    },
    context: [
      "Architecture portfolios tend to show everything at once: a grid of buildings, a list of services, a paragraph about concrete. The work is flattened into thumbnails.",
      "Meridian is a concept for a practice that wants each project to be entered, not browsed. The site behaves like a building: a threshold, a corridor, a room, a view.",
    ],
    approach: [
      {
        title: "One room at a time",
        body: "Full-viewport project chapters with a single image, a drawing and a short text. Scrolling moves through the project, never away from it.",
        variant: "meridian-stair",
        alt: "A stair section drawn as a black zigzag on a concrete-grey field.",
      },
      {
        title: "Structure as ornament",
        body: "A visible grid, drawing conventions and hairlines. There are no decorative graphics; the layout is the identity.",
        variant: "meridian-facade",
        alt: "A facade elevation: a grid of windows with one lit in signal red.",
      },
      {
        title: "An index that behaves like a plan",
        body: "The project index opens as a plan drawing, with each project a room you can point to.",
        variant: "meridian-plan",
        alt: "A floor plan drawing with thick ink walls, dimension lines and a signal-red door datum.",
      },
    ],
    build: {
      intro:
        "A chaptered prototype built around scroll-snap sections, native view transitions and images that are always given the full frame.",
      facts: [
        { label: "Scope", value: "Identity, editorial system, web build" },
        { label: "Stack", value: "Next.js, CSS scroll snap, View Transitions" },
        { label: "Status", value: "Concept — not launched" },
      ],
      notes: [
        "Project chapters use scroll snap on pointer devices and a plain vertical flow on touch.",
        "The index is a coded plan drawing rather than an image, so it stays sharp and responsive.",
        "No autoplay video; one image per view keeps the page light.",
      ],
    },
    artifact: "meridian",
    gallery: [
      {
        variant: "meridian-stair",
        alt: "Stair section drawing in ink on concrete grey.",
        index: "01",
        label: "Section A—A",
      },
      {
        variant: "meridian-facade",
        alt: "South elevation with a signal-lit window in a pale grid.",
        index: "02",
        label: "South elevation",
      },
    ],
    credits: [
      { label: "Type", value: "Archivo, Instrument Serif, JetBrains Mono" },
      { label: "Design and build", value: "Erster Mond" },
      { label: "Status", value: "Self-initiated concept" },
    ],
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    kind: "Concept",
    year: "2025",
    disciplines: ["Editorial design", "Typography", "Development"],
    role: "Design and build",
    premise: "A landscape journal built for reading, not scrolling.",
    summary:
      "Long-form writing on land and place, with room to breathe.",
    cover: {
      variant: "field-cover",
      alt: "Concept cover for Field Notes: layered grey horizons with the journal title in white.",
    },
    context: [
      "Most online journals are blogs with better photography. The reading experience is an afterthought: narrow columns, infinite sidebars, a newsletter modal.",
      "Field Notes is a concept for a small journal of landscape writing. It treats each issue as a printed object — a cover, a contents page, essays set at a comfortable measure, and plates between them.",
    ],
    approach: [
      {
        title: "A measure made for reading",
        body: "One column, 62 characters, generous leading. No sidebars, no related-content rails, no interruptions.",
        variant: "field-horizon",
        alt: "A horizon plate: three pale bands, a signal line and a short quote.",
      },
      {
        title: "Images as pauses",
        body: "Full-bleed plates appear between essays, never inside the text. They mark time rather than illustrate it.",
        variant: "field-contour",
        alt: "A contour study: nested grey lines on a near-black field.",
      },
      {
        title: "An index arranged like a map",
        body: "Issues are filed by season and region, with a contents page that reads like a route rather than a feed.",
        variant: "field-contents",
        alt: "A typographic contents page with four numbered sections and a contour drawing.",
      },
    ],
    build: {
      intro:
        "A static editorial system with an MDX-ready content model, typographic scales tuned for long reading, and a progress indicator that stays out of the way.",
      facts: [
        { label: "Scope", value: "Editorial system, web build, reading experience" },
        { label: "Stack", value: "Next.js, MDX-ready content model, variable type" },
        { label: "Status", value: "Concept — not published" },
      ],
      notes: [
        "Body text is set at 62ch with a dedicated reading scale.",
        "Full-bleed plates sit between essays, never inline.",
        "Reading progress appears only after the first screen.",
      ],
    },
    artifact: "field",
    gallery: [
      {
        variant: "field-contour",
        alt: "Nested contour lines in grey with one signal contour.",
        index: "01",
        label: "Contour study",
      },
      {
        variant: "field-horizon",
        alt: "Horizon bands in pale tones with a quote set in display type.",
        index: "02",
        label: "Horizon plate",
      },
    ],
    credits: [
      { label: "Type", value: "Archivo, Instrument Serif, JetBrains Mono" },
      { label: "Design and build", value: "Erster Mond" },
      { label: "Status", value: "Self-initiated concept" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
