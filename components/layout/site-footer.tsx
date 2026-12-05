import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";
import { PhaseMark } from "@/components/ui/phase-mark";
import { moonPhase } from "@/lib/moon";
import { site } from "@/lib/site";

export function SiteFooter() {
  const moon = moonPhase();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-paper text-ink border-t border-rule">
      <div className="wrap pb-8 pt-16 md:pt-24">
        <div className="flex flex-col gap-10 border-b border-rule pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Wordmark
              className="text-[clamp(2.5rem,6vw,5.5rem)] font-medium tracking-[-0.04em]"
              markId="footer"
            />
            <p className="mt-5 max-w-[30ch] text-[15px] leading-relaxed text-graphite">
              An independent creative technology company. Websites, software and
              the systems between them.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex min-h-11 items-center gap-3 self-start text-[clamp(1.07rem,1.6vw,1.35rem)] md:self-auto"
          >
            <span className="link-underline">Start a project</span>
            <span className="flex h-10 w-10 items-center justify-center border border-white/25 transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
              <svg
                viewBox="0 0 16 16"
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <path
                  d="M4 12 12 4M6 4h6v6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </span>
          </Link>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="meta text-graphite">Enquiries</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-3 inline-flex min-h-11 items-center text-[clamp(1.1rem,2vw,1.6rem)] tracking-[-0.02em]"
            >
              {site.email}
            </a>
            <p className="meta mt-6 text-graphite">{site.availability}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="meta mb-4 text-graphite">Menu</p>
            <ul className="space-y-2 text-[14px]">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline inline-flex min-h-11 items-center text-ink/80 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="meta mb-4 text-graphite">Elsewhere</p>
            <ul className="space-y-2 text-[14px]">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="link-underline inline-flex min-h-11 items-center text-ink/80 hover:text-ink"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="meta mb-4 text-graphite">Legal</p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <Link
                  href="/imprint"
                  className="link-underline inline-flex min-h-11 items-center text-ink/80 hover:text-ink"
                >
                  Imprint
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="link-underline inline-flex min-h-11 items-center text-ink/80 hover:text-ink"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-rule pt-6 text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">
            © {year} Erster Mond. All rights reserved.
          </p>
          <p className="meta flex items-center gap-2">
            <PhaseMark
              id="footer-phase"
              className="h-3 w-3 text-graphite"
            />
            {moon.name} · {moon.illumination}%
          </p>
          <p className="meta">
            Set in Archivo, Instrument Serif &amp; JetBrains Mono. Built in-house.
          </p>
        </div>
      </div>
    </footer>
  );
}
