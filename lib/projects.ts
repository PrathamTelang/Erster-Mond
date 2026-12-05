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
  artifact: "relay" | "kiln" | "meridian" | "field";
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
    premise:
      "An operations layer for a small manufacturer, built around the work rather than another dashboard.",
    summary:
      "Orders, stock, invoicing and delivery connected in one calm system.",
    cover: {
      variant: "relay-cover",
      alt: "Concept cover for Relay: a typographic system map with connected nodes on a black field.",
    },
    context: [
      "A small manufacturer does not need another dashboard. It needs one place where an order, a stock movement and an invoice agree.",
      "Most of the day is lost in the gaps between three tools, each holding a slightly different version of the truth.",
    ],
    approach: [
      {
        title: "One source of truth",
        body: "Orders, stock and invoices share one model, and each change shows what else moves.",
        variant: "relay-flow",
        alt: "A vertical order-to-invoice flow with four numbered stages and one exception highlighted.",
      },
      {
        title: "Exceptions, not dashboards",
        body: "The default view is quiet; anything that needs a person rises to the top with a reason and a next action.",
        variant: "relay-ledger",
        alt: "A typographic ledger of order rows with one exception highlighted.",
      },
      {
        title: "Integrations as plumbing",
        body: "Typed APIs, retries and a human-readable log keep the shop, workshop and books connected.",
        variant: "relay-map",
        alt: "A system map connecting shop, stock, ledger and courier nodes.",
      },
    ],
    artifact: "relay",
  },
  {
    slug: "kiln-and-co",
    title: "Kiln & Co.",
    kind: "Concept",
    year: "2026",
    disciplines: ["Art direction", "Commerce", "Development"],
    premise:
      "A ceramics studio's shop, arranged like a room rather than a catalogue.",
    summary:
      "A storefront concept where objects are given space, light and a little silence.",
    cover: {
      variant: "kiln-cover",
      alt: "Concept cover for Kiln & Co. showing three ceramic vessels on a pale grey field with a dark clay panel.",
    },
    context: [
      "Craft commerce usually behaves like inventory: a grid of thumbnails, a price, a button.",
      "This concept treats a ceramics studio's shop as a quiet room, one object at a time.",
    ],
    approach: [
      {
        title: "Object before grid",
        body: "Product pages open on a full-height composition; specifications appear only when asked for.",
        variant: "kiln-rings",
        alt: "Concentric thrown rings in white on a graphite field.",
      },
      {
        title: "An uneven rhythm",
        body: "A two-column index with deliberate offsets and 3:4 crops.",
        variant: "kiln-shelf",
        alt: "A shelf study of six small vessels in two rows on a pale grey field.",
      },
      {
        title: "Checkout without theatre",
        body: "A two-step cart, no account, and a confirmation that reads like a receipt rather than a celebration.",
        variant: "kiln-cart",
        alt: "A receipt-like checkout composition with an object thumbnail, item rows and a dark payment button.",
      },
    ],
    artifact: "kiln",
  },
  {
    slug: "meridian",
    title: "Meridian",
    kind: "Concept",
    year: "2025",
    disciplines: ["Identity", "Web design", "Development"],
    premise:
      "An architecture practice's site as a sequence of precise rooms.",
    summary: "One project, one view, one idea at a time.",
    cover: {
      variant: "meridian-cover",
      alt: "Concept cover for Meridian: a stepped architectural form in pale concrete on a near-black field.",
    },
    context: [
      "Architecture portfolios tend to show everything at once, flattening the work into thumbnails.",
      "Meridian treats each project as a room to enter: a threshold, a corridor, a view.",
    ],
    approach: [
      {
        title: "One room at a time",
        body: "Full-viewport chapters with one image, one drawing and a short text.",
        variant: "meridian-stair",
        alt: "A stair section drawn as a black zigzag on a concrete-grey field.",
      },
      {
        title: "Structure as ornament",
        body: "A visible grid, drawing conventions and hairlines: the layout is the identity.",
        variant: "meridian-facade",
        alt: "A facade elevation: a grid of windows with one lit in signal red.",
      },
      {
        title: "An index that behaves like a plan",
        body: "The index opens as a plan drawing, each project a room you can point to.",
        variant: "meridian-plan",
        alt: "A floor plan drawing with thick ink walls, dimension lines and a signal-red door datum.",
      },
    ],
    artifact: "meridian",
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    kind: "Concept",
    year: "2025",
    disciplines: ["Editorial design", "Typography", "Development"],
    premise: "A landscape journal built for reading, not scrolling.",
    summary:
      "Long-form writing on land and place, with room to breathe.",
    cover: {
      variant: "field-cover",
      alt: "Concept cover for Field Notes: layered grey horizons with the journal title in white.",
    },
    context: [
      "Most online journals are blogs with better photography, where reading is an afterthought.",
      "Field Notes treats each issue as a printed object: a cover, a contents page, essays and plates.",
    ],
    approach: [
      {
        title: "A measure made for reading",
        body: "One column at 62 characters, with generous leading and no interruptions.",
        variant: "field-horizon",
        alt: "A horizon plate: three pale bands, a signal line and a short quote.",
      },
      {
        title: "Images as pauses",
        body: "Full-bleed plates appear between essays, never inside the text.",
        variant: "field-contour",
        alt: "A contour study: nested grey lines on a near-black field.",
      },
      {
        title: "An index arranged like a map",
        body: "Issues are filed by season and region, with a contents page that reads like a route.",
        variant: "field-contents",
        alt: "A typographic contents page with four numbered sections and a contour drawing.",
      },
    ],
    artifact: "field",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
