/**
 * Primary navigation, shared by the header and the full-screen menu. Kept in
 * one place so the order and labels never drift apart.
 */
export const primaryNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
] as const;

export type PrimaryNavItem = (typeof primaryNav)[number];
