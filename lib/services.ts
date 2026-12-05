export type Service = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  body: string;
  outcome: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "design",
    index: "01",
    title: "Design",
    summary:
      "Strategy, identity and interface. The part people see and remember.",
    body: "We define what a business needs to say, then give it a clear visual and digital form. Strategy, art direction, identity and interface are shaped together, so the result feels deliberate rather than decorated.",
    outcome:
      "A clear identity and a digital experience that feels specific to the business.",
    deliverables: [
      "Digital strategy",
      "Creative direction",
      "Brand identity",
      "UI/UX design",
      "Digital experiences",
    ],
  },
  {
    slug: "engineering",
    index: "02",
    title: "Engineering",
    summary:
      "Websites, applications and software built to hold up in the real world.",
    body: "We build the things we design. From marketing sites to custom applications, the code is typed, fast, accessible and maintainable. The technical decisions support the idea instead of limiting it.",
    outcome:
      "A product that loads fast, works well, and can grow without a rebuild.",
    deliverables: [
      "Website development",
      "Custom software",
      "Web applications",
      "Interactive experiences",
      "Technical implementation",
    ],
  },
  {
    slug: "systems",
    index: "03",
    title: "Systems",
    summary:
      "Automation, integrations and infrastructure that connect the work behind the scenes.",
    body: "A good interface is only part of the job. We connect the tools, data and workflows behind it so the business runs smoothly. The visible layer and the operational layer are designed to agree with each other.",
    outcome:
      "Less manual work, cleaner handoffs, and a digital setup that actually fits the business.",
    deliverables: [
      "Business automation",
      "API integrations",
      "Digital infrastructure",
      "Connected workflows",
      "Custom digital systems",
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
