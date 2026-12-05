import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PhaseMark } from "@/components/ui/phase-mark";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center py-[clamp(4rem,10vw,9rem)]">
      <div className="meta flex items-baseline justify-between gap-4 border-t border-rule pt-3 text-graphite">
        <span>
          <span className="text-ink">404</span>
          <span className="mx-2">—</span>
          Page not found
        </span>
        <PhaseMark id="not-found" className="h-3.5 w-3.5 text-graphite" />
      </div>

      <h1 className="display-xl mt-[clamp(2.5rem,7vw,5.5rem)] max-w-[12ch]">
        This page has set.
      </h1>

      <p className="body-lg mt-7 max-w-[42ch] text-graphite">
        The address you followed does not exist, or it has moved. The work is
        still here.
      </p>

      <nav aria-label="Helpful links" className="mt-12">
        <ul className="flex flex-wrap gap-x-8 gap-y-4 border-t border-rule pt-5">
          {[
            { href: "/", label: "Home" },
            { href: "/work", label: "Work" },
            { href: "/studio", label: "Studio" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group inline-flex min-h-11 items-center gap-2 text-[15px]"
              >
                <span className="link-underline">{link.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-graphite transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
