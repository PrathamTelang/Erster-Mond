import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/action-link";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/motion/reveal";
import { StudioPlate } from "@/components/visuals/studio-plate";
import { ContactCta } from "@/components/sections/contact-cta";
import { PhaseMark } from "@/components/ui/phase-mark";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Erster Mond is an independent creative technology company. Small by choice: fewer projects, closer attention, one team from first question to launch.",
  alternates: { canonical: "/studio" },
};

const principles = [
  {
    index: "01",
    title: "Idea before layout",
    body: "We do not start with a moodboard. We start with the argument a business needs to make, then find the form that carries it. Style that arrives before thought is just decoration.",
  },
  {
    index: "02",
    title: "One team, no handoff",
    body: "Design and development sit in the same hands. The person who draws the interface is the person who builds it, so nothing is lost in translation and nothing is promised that cannot be shipped.",
  },
  {
    index: "03",
    title: "The browser is the proof",
    body: "A layout is not finished in a design file. We make decisions in the browser, on real devices, with real content — where type, spacing and motion actually meet.",
  },
  {
    index: "04",
    title: "Leave it cleaner",
    body: "A launch is not the end of the argument. We hand over documented, typed code and a system that can be extended without the studio in the room.",
  },
];

const capabilities = [
  {
    title: "Design",
    items: [
      "Art direction",
      "Interface design",
      "Design systems",
      "Editorial layout",
      "Responsive typography",
    ],
  },
  {
    title: "Build",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Headless CMS",
      "Commerce",
      "Performance",
    ],
  },
  {
    title: "Software",
    items: [
      "Product design",
      "Full-stack development",
      "Internal tools",
      "Customer portals",
      "API design",
    ],
  },
  {
    title: "Automation",
    items: [
      "Workflow mapping",
      "Rules and approvals",
      "Scheduled jobs",
      "Alerts",
      "Monitoring",
    ],
  },
  {
    title: "Integrations",
    items: [
      "Payments",
      "CRM and ERP",
      "Data sync",
      "Webhooks",
      "Observability",
    ],
  },
  {
    title: "Products",
    items: [
      "Discovery",
      "Prototyping",
      "MVP design",
      "MVP build",
      "Iteration",
    ],
  },
];

export default function StudioPage() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Studio"
        aside="Independent by design"
        lines={["A small studio,", "deliberately."]}
        lede={
          <p>
            Erster Mond is an independent creative technology company. We keep
            the studio small on purpose: fewer projects, closer attention, and
            one continuous line from the first question to the last detail.
          </p>
        }
      />

      <section
        aria-labelledby="studio-statement"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <div className="grid grid-cols-4 gap-y-10 border-t border-rule pt-4 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-5">
            <h2 id="studio-statement" className="display-l max-w-[15ch]">
              We would rather make a few things properly than many things
              quickly.
            </h2>
          </div>
          <div className="prose-edit col-span-4 md:col-span-6 md:col-start-7">
            <Reveal>
              <p>
                The studio takes on a small number of engagements at a time. That
                is not a scarcity tactic; it is the only way we know to stay
                close to the work. Every project gets the same small team, the
                same attention, and the same refusal to let a detail go because
                it is inconvenient.
              </p>
              <p>
                We work with businesses that have something worth saying and
                would rather be understood than compared. Often that means
                rebuilding how they present themselves, not just how their site
                looks — and connecting the systems that sit behind it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-4 gap-y-8 md:grid-cols-12 md:gap-x-6">
          <Reveal className="col-span-4 md:col-span-6">
            <StudioPlate />
          </Reveal>
          <dl className="col-span-4 grid content-end gap-x-6 sm:grid-cols-2 md:col-span-5 md:col-start-8">
            {[
              ["Independent", "Owned and run by the people doing the work."],
              ["Design + build", "One team from first sketch to deployment."],
              ["Selective", "A short client list, by choice."],
              ["Concept-led", "An idea before a layout, every time."],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-rule py-4">
                <dt className="text-[14px] font-medium tracking-[-0.01em]">
                  {term}
                </dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-graphite">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="principles-title"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule pt-4 text-graphite">
          <h2 id="principles-title">
            <span className="text-ink">02</span>
            <span className="mx-2">—</span>
            Principles
          </h2>
          <span>Four working rules</span>
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)]">
          {principles.map((principle) => (
            <Reveal key={principle.index}>
              <div className="grid grid-cols-4 gap-y-4 border-t border-rule py-7 md:grid-cols-12 md:gap-x-6">
                <p className="meta col-span-4 text-graphite md:col-span-2">
                  {principle.index}
                </p>
                <h3 className="display-m col-span-4 max-w-[18ch] md:col-span-4">
                  {principle.title}
                </h3>
                <p className="col-span-4 max-w-[48ch] text-[15px] leading-relaxed text-graphite md:col-span-5 md:col-start-8">
                  {principle.body}
                </p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-rule" />
        </div>
      </section>

      <section
        aria-labelledby="name-title"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <div className="grid grid-cols-4 gap-y-8 border-t border-rule pt-4 md:grid-cols-12 md:gap-x-6">
          <div className="col-span-4 md:col-span-3">
            <h2 id="name-title" className="meta text-graphite">
              <span className="text-ink">03</span>
              <span className="mx-2">—</span>
              The name
            </h2>
          </div>

          <div className="col-span-4 flex items-start gap-6 md:col-span-8 md:col-start-5">
            <PhaseMark
              id="studio-name"
              className="mt-1 h-12 w-12 shrink-0 text-ink sm:h-16 sm:w-16"
            />
            <div>
              <p className="display-m max-w-[18ch]">
                Erster Mond means first moon.
              </p>
              <div className="prose-edit mt-5">
                <p>
                  Not the full moon — the first one. The thin crescent you have
                  to look for. It is the version of anything where its character
                  is decided, before the shape is obvious to anyone else.
                </p>
                <p>
                  We treat that first version with the care of a final one. The
                  mark in the corner is built from it: a disc with an offset
                  counter, not a moon icon.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="studio-capabilities"
        className="wrap pb-[clamp(4rem,8vw,7rem)]"
      >
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule pt-4 text-graphite">
          <h2 id="studio-capabilities">
            <span className="text-ink">04</span>
            <span className="mx-2">—</span>
            Capabilities
          </h2>
          <span>{site.availability}</span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3">
          {capabilities.map((group) => (
            <div key={group.title} className="border-t border-rule pt-4">
              <h3 className="meta text-ink">{group.title}</h3>
              <ul className="mt-4 space-y-2 text-[14px] text-graphite">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ActionLink href="/services" variant="text">
            Services &amp; approach
          </ActionLink>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
