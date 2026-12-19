export type ProjectKind = "Client" | "Concept" | "Experiment";

export type PlateVariant =
  | "relay-cover"
  | "relay-flow"
  | "relay-ledger"
  | "relay-map"
  | "aurel-cover"
  | "aurel-home"
  | "aurel-details"
  | "aurel-in-use"
  | "aurel-materials"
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
  artifact?: "relay" | "meridian" | "field";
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
    slug: "aurel",
    title: "Aurel",
    kind: "Concept",
    year: "2026",
    disciplines: ["Product design", "Art direction", "Development"],
    premise:
      "A steel and walnut espresso machine for the kitchen counter. Built for the cups you make every day.",
    summary:
      "A concept for an espresso machine at home: two group heads, brushed steel, walnut and chrome.",
    cover: {
      variant: "aurel-cover",
      alt: "Concept cover for Aurel: a two-group espresso machine in brushed steel and walnut on a dark field.",
    },
    context: [
      "Brushed steel, walnut, chrome. Built for daily use.",
      "At the counter, group heads, gauges and controls stay within reach. At home, the same machine becomes part of the morning routine.",
    ],
    approach: [
      {
        title: "The parts that matter",
        body: "Select a part to see it up close.",
        variant: "aurel-details",
        alt: "A close study of the chrome group heads on the working face of the Aurel espresso machine.",
      },
      {
        title: "From beans to cup",
        body: "Grind, pull, steam, pour. Built for the routine you come back to.",
        variant: "aurel-in-use",
        alt: "A sequence of coffee beans, preparation, the pour and a finished cup.",
      },
      {
        title: "Materials, up close",
        body: "Brushed steel, walnut, and chrome, chosen for how they wear and feel in use.",
        variant: "aurel-materials",
        alt: "Material studies of brushed steel, walnut and polished chrome.",
      },
    ],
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
