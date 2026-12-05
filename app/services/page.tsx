import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/action-link";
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
    index: "01",
    title: "A conversation",
    body: "You tell us what you are making, what is not working, and what a good outcome would look like. We ask the awkward questions early, while they are still cheap.",
  },
  {
    index: "02",
    title: "A written proposal",
    body: "Scope, sequence, cost and assumptions, in plain language. No retainers hidden in a deck. If the fit is wrong, we say so before anyone signs.",
  },
  {
    index: "03",
    title: "The work",
    body: "A small team, close to the decisions, working in short cycles with something real to look at each time. You see the site in a browser from the first week.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Services"
        aside="Design, engineering, systems"
        lines={["Six disciplines,", "one continuous line."]}
        lede={
          <p>
            We work across design, development, software, automation,
            integrations and digital products — but not as a menu of separate
            services. The point is one coherent piece of work, made by the same
            people from the first question to launch.
          </p>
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
                  {service.index} / {service.title}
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
                <p className="meta text-graphite">{service.index} / 06</p>
                <h2
                  id={`${service.slug}-title`}
                  className="display-m mt-4 max-w-[12ch]"
                >
                  {service.title}
                </h2>
              </div>

              <div className="col-span-4 md:col-span-4 md:col-start-5">
                <Reveal>
                  <p className="body-lg max-w-[40ch]">{service.body}</p>
                  <p className="mt-8 border-l-2 border-ink pl-4 text-[14.5px] leading-relaxed text-graphite">
                    {service.outcome}
                  </p>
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
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule pt-4 text-graphite">
          <h2 id="engagement-title">
            <span className="text-ink">07</span>
            <span className="mx-2">—</span>
            Engagement
          </h2>
          <span>How a project starts</span>
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-4">
            <h3 className="display-l max-w-[10ch]">No black boxes.</h3>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-relaxed text-graphite">
              Most of what goes wrong in a project goes wrong before it starts:
              unclear scope, unspoken assumptions, a budget nobody named. We try
              to settle those first.
            </p>
          </div>

          <ol className="col-span-4 md:col-span-7 md:col-start-6">
            {steps.map((step) => (
              <li
                key={step.index}
                className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-rule py-5 first:border-t-0 first:pt-0"
              >
                <span className="meta pt-1 text-graphite">{step.index}</span>
                <div>
                  <h4 className="text-[1.05rem] font-medium tracking-[-0.01em]">
                    {step.title}
                  </h4>
                  <p className="mt-2 max-w-[46ch] text-[14.5px] leading-relaxed text-graphite">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ActionLink href="/contact">Start a project</ActionLink>
          <p className="meta text-graphite">
            Every enquiry is read by the studio.
          </p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
