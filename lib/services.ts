export type Service = {
  slug: string;
  title: string;
  summary: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    slug: "design",
    title: "Design",
    summary: "Identity, interface and art direction, shaped as one idea.",
    deliverables: ["Digital strategy", "Brand identity", "UI/UX design"],
  },
  {
    slug: "engineering",
    title: "Engineering",
    summary: "Websites, applications and custom software, built to last.",
    deliverables: ["Website development", "Web applications", "Custom software"],
  },
  {
    slug: "systems",
    title: "Systems",
    summary: "Automation and integrations that connect the work behind the screen.",
    deliverables: ["Business automation", "API integrations", "Digital infrastructure"],
  },
];
