import Link from "next/link";
import { Wordmark } from "@/components/layout/wordmark";
import { Magnetic } from "@/components/motion/magnetic";
import { site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer bg-paper text-ink">
      <div className="wrap py-12 md:py-16">
        <div className="flex flex-col gap-10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Magnetic>
              <Wordmark
                className="text-[clamp(2rem,4.5vw,4rem)] font-medium tracking-[-0.04em]"
                markId="footer"
              />
            </Magnetic>
            <p className="meta mt-4 text-ink">{site.availability}</p>
          </div>

          <div className="md:text-right">
            <p className="meta text-ink">Enquiries</p>
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="link-underline mt-2 inline-flex min-h-11 items-center text-[clamp(1.1rem,2.4vw,1.75rem)] tracking-[-0.02em]"
              >
                {site.email}
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="grid gap-8 py-8 sm:grid-cols-2">
          <nav aria-label="Footer">
            <p className="meta text-ink">Menu</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px]">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Magnetic>
                    <Link
                      href={item.href}
                      className="link-underline inline-flex min-h-11 items-center text-ink hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:text-right">
            <p className="meta text-ink">Legal</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[14px] sm:justify-end">
              <li>
                <Magnetic>
                  <Link
                    href="/imprint"
                    className="link-underline inline-flex min-h-11 items-center text-ink hover:text-ink"
                  >
                    Imprint
                  </Link>
                </Magnetic>
              </li>
              <li>
                <Magnetic>
                  <Link
                    href="/privacy"
                    className="link-underline inline-flex min-h-11 items-center text-ink hover:text-ink"
                  >
                    Privacy
                  </Link>
                </Magnetic>
              </li>
            </ul>
          </div>
        </div>

        <p className="meta pt-6 text-ink">
          Â© {year} Erster Mond
        </p>
      </div>
    </footer>
  );
}

