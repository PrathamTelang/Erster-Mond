import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Design, engineering and systems. How Erster Mond shapes digital strategy, builds websites and software, and connects the infrastructure behind them.",
  alternates: { canonical: "/services" },
};

const steps = [
  {
    title: "A conversation",
    body: "We learn what you are making and what a good outcome looks like.",
  },
  {
    title: "A written proposal",
    body: "Scope, sequence and cost, in plain language.",
  },
  {
    title: "The work",
    body: "A small team, short cycles, something real to look at each week.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        lines={["Design, engineering,", "systems."]}
        lede={
          <p>One team, from first question to launch.</p>
        }
      >
        <nav aria-label="Services" className="mt-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-4">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="meta link-underline inline-flex min-h-11 items-center text-graphite hover:text-ink"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <section aria-label="Services in detail" className="wrap">
        {services.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className="scroll-mt-[calc(var(--header-h)+2rem)] border-t border-rule py-[clamp(2.5rem,5vw,4.5rem)]"
          >
            <div className="grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
              <div className="col-span-4 md:col-span-3">
                <h2
                  id={`${service.slug}-title`}
                  className="display-m max-w-[12ch]"
                >
                  {service.title}
                </h2>
              </div>

              <div className="col-span-4 md:col-span-4 md:col-start-5">
                <Reveal>
                  <p className="body-lg max-w-[40ch]">{service.summary}</p>
                </Reveal>
              </div>

              <div className="col-span-4 md:col-span-3 md:col-start-10">
                <p className="meta mb-4 text-graphite">Includes</p>
                <ul className="space-y-2 text-[14px]">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border-t border-rule pt-2 first:border-t-0 first:pt-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="engagement-title"
        className="wrap pb-[clamp(4rem,8vw,7rem)] pt-[clamp(2rem,4vw,3rem)]"
      >
        <div className="hairline pt-4">
          <h2 id="engagement-title" className="meta text-graphite">
            Engagement
          </h2>
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-4">
            <h3 className="display-l max-w-[10ch]">Clear from the start.</h3>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-graphite">
              Scope, cost and assumptions named early, while they are still
              cheap to change.
            </p>
          </div>

          <ol className="col-span-4 md:col-span-7 md:col-start-6">
            {steps.map((step) => (
              <li
                key={step.title}
                className="border-t border-rule py-5 first:border-t-0 first:pt-0"
              >
                <h4 className="text-[1.05rem] font-medium tracking-[-0.01em]">
                  {step.title}
                </h4>
                <p className="mt-2 max-w-[46ch] text-[14.5px] leading-relaxed text-graphite">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
