/**
 * Single source of truth for studio details.
 *
 * Items marked PLACEHOLDER are intentionally configurable: replace them with
 * the studio's real details before launch. No address, founding year, team
 * size or award is stated anywhere because none has been supplied.
 */
export const site = {
  name: "Erster Mond",
  tagline: "Creative technology & digital solutions",
  description:
    "Erster Mond is an independent creative technology company. We design and build websites, custom software, automation and the integrations that connect them.",
  // PLACEHOLDER: confirm the production domain.
  url: "https://erstermond.studio",
  // PLACEHOLDER: confirm the studio enquiry address.
  email: "hello@erstermond.studio",
  // PLACEHOLDER: update availability whenever it changes.
  availability: "Available for select projects",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  // PLACEHOLDER: accounts are not live yet. Replace hrefs with real profiles
  // or remove entries; the footer and contact page render from this list.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Are.na", href: "https://www.are.na/" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
