import { Reveal } from "@/components/motion/reveal";
import { ActionLink } from "@/components/ui/action-link";
import { site } from "@/lib/site";

export function ContactCta() {
  return (
    <section className="relative overflow-hidden bg-paper text-ink border-t border-rule">
      <svg
        aria-hidden="true"
        viewBox="0 0 900 900"
        className="pointer-events-none absolute -right-[18%] top-1/2 hidden h-[130%] w-auto -translate-y-1/2 text-ink/[0.07] md:block"
      >
        <circle cx="450" cy="450" r="430" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="450" cy="450" r="300" fill="none" stroke="currentColor" strokeWidth="1" />
        <line x1="20" y1="450" x2="880" y2="450" stroke="currentColor" strokeWidth="1" />
        <line x1="450" y1="20" x2="450" y2="880" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="wrap relative py-[clamp(5rem,11vw,10rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-3.5">
          <p className="meta text-graphite">
            <span className="text-ink">08</span>
            <span className="mx-2">—</span>
            Contact
          </p>
          <p className="meta text-graphite">{site.availability}</p>
        </div>

        <Reveal>
          <h2 className="display-l mt-[clamp(2.5rem,6vw,5rem)] max-w-[14ch]">
            Have something in mind?
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 flex flex-col gap-8 border-t border-rule pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="meta mb-3 text-graphite">Write to us</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline inline-flex min-h-11 items-center text-[clamp(1.35rem,4.4vw,3.75rem)] font-medium tracking-[-0.03em]"
              >
                {site.email}
              </a>
            </div>
            <ActionLink href="/contact" variant="light">
              Start a project
            </ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
