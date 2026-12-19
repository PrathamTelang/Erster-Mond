import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AurelMedia } from "@/components/aurel/aurel-media";
import { PartsSelector } from "@/components/aurel/parts-selector";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { ActionLink } from "@/components/ui/action-link";
import {
  aurelCards,
  aurelInUse,
  aurelMaterials,
  aurelNav,
  aurelSpecs,
} from "@/lib/aurel";
import type { Project } from "@/lib/projects";

export function AurelCaseStudy({ next }: { next: Project }) {
  return (
    <article>
      <nav aria-label="On this page" className="wrap">
        <div className="meta flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-rule py-3 text-ink">
          <span className="mr-auto tracking-[0.16em]">AUREL</span>
          {aurelNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="link-underline inline-flex min-h-11 items-center"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <header id="machine" className="wrap pt-[clamp(1.5rem,3vw,2.5rem)]">
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3 text-ink">
          <Link
            href="/work"
            className="link-underline inline-flex min-h-11 items-center gap-2 text-ink"
          >
            <ArrowLeft aria-hidden="true" className="h-3 w-3" />
            All work
          </Link>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Concept</span>
            <span>2026</span>
            <span>Product design / Art direction / Development</span>
          </span>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-4 gap-y-10 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-5">
            <p className="meta text-ink">Brushed steel, walnut, chrome</p>
            <p className="meta mt-1 text-ink">Built for daily use</p>
            <h1 className="display-xl mt-6">
              <MaskLines onLoad lines={["AUREL"]} delay={0.1} />
            </h1>
            <p className="display-m mt-8 max-w-[14ch]">Made for daily use.</p>
            <p className="body-lg mt-6 max-w-[38ch]">
              A steel and walnut espresso machine for the kitchen counter. Built
              for the cups you make every day.
            </p>
            <div className="mt-8">
              <ActionLink href="#details" variant="text">
                See the details
              </ActionLink>
            </div>
          </div>

          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <Reveal>
              <div className="aspect-[4/3] overflow-hidden bg-paper-deep">
                <AurelMedia id="hero" />
              </div>
            </Reveal>
          </div>
        </div>

        <dl className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-x-6 gap-y-4 border-t border-rule pt-4 sm:grid-cols-3">
          {aurelSpecs.map((spec) => (
            <div key={spec.label}>
              <dt className="meta text-ink/60">{spec.label}</dt>
              <dd className="mt-1 text-[15px] text-ink">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <section
        aria-labelledby="aurel-machine-title"
        className="wrap py-[clamp(4rem,8vw,7rem)]"
      >
        <h2
          id="aurel-machine-title"
          className="meta border-b border-rule pb-3 text-ink"
        >
          The machine
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
          {aurelCards.map((card) => (
            <article key={card.label}>
              <h3 className="meta text-ink">{card.label}</h3>
              <p className="body-lg mt-3 max-w-[30ch]">{card.copy}</p>
              <div className="mt-5 aspect-[4/3] overflow-hidden bg-paper-deep">
                <AurelMedia id={card.media} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="details"
        aria-labelledby="aurel-details-title"
        className="wrap py-[clamp(4rem,8vw,7rem)]"
      >
        <div className="grid grid-cols-4 gap-y-6 md:grid-cols-12 md:gap-x-6">
          <h2 id="aurel-details-title" className="display-l col-span-4 md:col-span-7">
            The parts that
            <br />
            matter.
          </h2>
          <p className="body-lg col-span-4 max-w-[30ch] md:col-span-4 md:col-start-9 md:self-end">
            Select a part to see it up close.
          </p>
        </div>

        <PartsSelector />
      </section>

      <section
        id="use"
        aria-labelledby="aurel-use-title"
        className="wrap border-t border-rule py-[clamp(4rem,8vw,7rem)]"
      >
        <h2 id="aurel-use-title" className="display-l">
          From beans
          <br />
          to cup.
        </h2>
        <p className="body-lg mt-6 max-w-[44ch]">
          Grind, pull, steam, pour. Built for the routine you come back to.
        </p>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {aurelInUse.map((item) => (
            <article key={item.label}>
              <h3 className="meta text-ink">{item.label}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
                {item.copy}
              </p>
              <div className="mt-4 aspect-[4/5] overflow-hidden bg-paper-deep">
                <AurelMedia id={item.media} />
              </div>
            </article>
          ))}
        </div>

        <p className="display-m mt-[clamp(2.5rem,5vw,4rem)] max-w-[18ch]">
          Made for everyday coffee
        </p>
      </section>

      <section
        id="materials"
        aria-labelledby="aurel-materials-title"
        className="wrap border-t border-rule py-[clamp(4rem,8vw,7rem)]"
      >
        <h2 id="aurel-materials-title" className="display-l">
          Materials,
          <br />
          up close.
        </h2>
        <p className="body-lg mt-6 max-w-[48ch]">
          Brushed steel, walnut, and chrome, chosen for how they wear and feel in
          use.
        </p>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] space-y-[clamp(3.5rem,7vw,6rem)]">
          {aurelMaterials.map((item, index) => {
            const reversed = index % 2 === 1;

            return (
              <div
                key={item.title}
                className="grid grid-cols-4 items-center gap-y-6 md:grid-cols-12 md:gap-x-6"
              >
                <div
                  className={`col-span-4 md:col-span-5 ${
                    reversed ? "md:order-2 md:col-start-8" : ""
                  }`}
                >
                  <h3 className="display-m max-w-[14ch]">{item.title}</h3>
                  <p className="body-lg mt-4 max-w-[34ch]">{item.copy}</p>
                </div>
                <div
                  className={`col-span-4 md:col-span-6 ${
                    reversed
                      ? "md:order-1 md:col-start-1"
                      : "md:col-start-7"
                  }`}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-paper-deep">
                    <AurelMedia id={item.media} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="aurel-contact-title"
        className="wrap border-t border-rule py-[clamp(5rem,10vw,9rem)]"
      >
        <p className="meta pt-3 text-ink">Espresso at home</p>
        <h2
          id="aurel-contact-title"
          className="display-l mt-[clamp(2rem,4vw,3.5rem)] max-w-[16ch]"
        >
          Ready when
          <br />
          you are.
        </h2>

        <div className="mt-10 flex flex-col gap-8 border-t border-rule pt-8 md:flex-row md:items-end md:justify-between">
          <ActionLink href="/contact" variant="solid">
            Contact us
          </ActionLink>
          <p className="meta text-ink">
            AUREL / Espresso machine for home use
          </p>
        </div>
      </section>

      <section className="wrap pb-[clamp(4rem,8vw,7rem)]">
        <Link href={`/work/${next.slug}`} className="group block pt-5">
          <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink">
            <span>Next project</span>
            <span>
              {next.kind} · {next.year}
            </span>
          </div>
          <div className="mt-6 flex items-baseline justify-between gap-6">
            <span className="display-xl max-w-[12ch] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:translate-x-2">
              {next.title}
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-8 w-8 shrink-0 text-ink transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink sm:h-12 sm:w-12"
            />
          </div>
        </Link>
      </section>
    </article>
  );
}
