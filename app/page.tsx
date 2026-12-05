import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { ProcessSection } from "@/components/sections/process";
import { SystemsSection } from "@/components/sections/systems";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHead } from "@/components/ui/section-head";
import { ProjectCard } from "@/components/work/project-card";
import { StudioPlate } from "@/components/visuals/studio-plate";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

const disciplines = [
  {
    index: "01",
    title: "Design",
    body: "Strategy, identity, interface and art direction. The part people see and remember.",
    items: ["Digital strategy", "Brand identity", "UI/UX design", "Digital experiences"],
  },
  {
    index: "02",
    title: "Engineering",
    body: "Websites, applications and custom software built with care. The part that has to work.",
    items: ["Website development", "Web applications", "Custom software", "Technical implementation"],
  },
  {
    index: "03",
    title: "Systems",
    body: "Automation, integrations and infrastructure. The part that keeps everything connected.",
    items: ["Business automation", "API integrations", "Digital infrastructure", "Connected workflows"],
  },
];

function HeroVisual() {
  return (
    <div
      className="relative overflow-hidden border border-rule bg-paper-deep"
      aria-label="A modular interface preview showing a website surface connected to system records"
      role="img"
    >
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="meta text-graphite">Fig. 01</span>
          <span className="hidden h-px w-8 bg-rule sm:block" aria-hidden="true" />
          <span className="meta text-ink/80">Interface / System</span>
        </div>
        <span className="meta hidden text-graphite sm:block">Live structure</span>
      </div>

      <div className="grid gap-px bg-rule lg:grid-cols-[1.05fr_0.95fr]">
        <div className="bg-paper p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
            <p className="meta text-graphite">Surface</p>
            <p className="meta text-graphite">Website</p>
          </div>
          <div className="mt-5 space-y-5">
            <div>
              <p className="meta text-graphite">Studio site</p>
              <p className="mt-3 max-w-[9ch] text-[clamp(1.7rem,3.1vw,3.1rem)] font-medium leading-[0.92] tracking-[-0.045em]">
                Make the work
                <br />
                <span className="serif-italic font-normal text-ink-soft">legible.</span>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 border-t border-rule pt-4">
              {[
                ["01", "Design"],
                ["02", "Build"],
                ["03", "Connect"],
              ].map(([n, label]) => (
                <div key={n}>
                  <p className="meta text-graphite">{n}</p>
                  <p className="mt-2 text-[13px] leading-snug">{label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border border-rule px-3 py-3">
              <span className="text-[13px]">Start a project</span>
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-graphite" />
            </div>
          </div>
        </div>

        <div className="bg-paper-deep p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
            <p className="meta text-graphite">System</p>
            <p className="meta text-ink/75">Connected</p>
          </div>

          <div className="mt-5 space-y-3">
            {[
              { label: "Inquiry", value: "New project", state: "Received" },
              { label: "Content", value: "CMS / pages", state: "Structured" },
              { label: "Workflow", value: "Ops / CRM", state: "Synced" },
            ].map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[64px_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-b border-rule pb-3 last:border-b-0 last:pb-0"
              >
                <span className="meta text-graphite">{row.label}</span>
                <span className="min-w-0 text-[13px] text-ink/85">{row.value}</span>
                <span className="meta text-graphite">{row.state}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-rule p-3">
            <div className="flex items-center justify-between gap-4">
              <p className="meta text-graphite">Flow</p>
              <p className="meta text-graphite">001</p>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-ink" aria-hidden="true" />
              <span className="h-px flex-1 bg-rule" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full border border-ink" aria-hidden="true" />
              <span className="h-px flex-1 bg-rule" aria-hidden="true" />
              <span className="h-2 w-2 rounded-full border border-ink/50" aria-hidden="true" />
            </div>
            <div className="mt-3 flex justify-between gap-3">
              <span className="meta text-graphite">Input</span>
              <span className="meta text-graphite">Logic</span>
              <span className="meta text-graphite">Output</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule px-4 py-3 sm:px-5">
        <p className="meta max-w-[44ch] leading-[1.7] text-graphite">
          The visible interface and the working system, built as one.
        </p>
        <p className="meta text-graphite">Erster Mond / 2026</p>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [relay, kiln, meridian] = projects;

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-rule">
        <div className="wrap grid gap-y-8 pb-6 pt-[clamp(1.25rem,2.8vw,2.5rem)] lg:min-h-[calc(100svh-var(--header-h))] lg:grid-rows-[auto_1fr_auto]">
          <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
            <p className="flex items-center gap-3">
              <span className="signal-dot" aria-hidden="true" />
              <span className="text-ink">Erster Mond</span>
              <span className="hidden sm:inline">/</span>
              <span className="hidden sm:inline">Creative technology studio</span>
            </p>
            <p className="hidden md:block">Design / Engineering / Systems</p>
            <p>{site.availability}</p>
          </div>

          <div className="grid items-end gap-10 py-2 lg:grid-cols-12 lg:gap-x-8 lg:py-8">
            <div className="lg:col-span-7">
              <p className="meta mb-6 flex items-center gap-3 text-graphite">
                <span className="text-ink">01</span>
                <span aria-hidden="true" className="h-px w-8 bg-rule" />
                Independent creative technology company
              </p>
              <h1 id="hero-title" className="display-xl max-w-[8.8ch]">
                <MaskLines
                  onLoad
                  delay={0.1}
                  lines={[
                    "Websites,",
                    "software, and the",
                    <>
                      <span className="serif-italic pr-[0.04em] font-normal text-ink-soft">
                        systems
                      </span>{" "}
                      behind them.
                    </>,
                  ]}
                />
              </h1>

              <div className="mt-8 grid gap-8 border-t border-rule pt-5 sm:grid-cols-[minmax(0,1fr)_176px] sm:items-start">
                <Reveal delay={0.36} y={14} fade={false}>
                  <p className="body-lg max-w-[32ch] text-ink-soft">
                    Erster Mond designs and builds the digital layer of a
                    business, from the first interface to the systems operating
                    behind it.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                    <ActionLink href="/work">Selected work</ActionLink>
                    <ActionLink href="/contact" variant="text">
                      Start a project
                    </ActionLink>
                  </div>
                </Reveal>

                <Reveal delay={0.42} y={14}>
                  <div className="sm:border-l sm:border-rule sm:pl-6">
                    <p className="meta mb-4 text-graphite">Disciplines</p>
                    <ul className="space-y-3 text-[14px] leading-snug">
                      {[
                        ["Design", "01"],
                        ["Engineering", "02"],
                        ["Systems", "03"],
                      ].map(([label, index]) => (
                        <li
                          key={label}
                          className="flex items-baseline justify-between gap-4 border-b border-rule pb-3 last:border-b-0 last:pb-0"
                        >
                          <span>{label}</span>
                          <span className="meta text-graphite">{index}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="lg:col-span-5 lg:self-end">
              <Reveal delay={0.24} y={18}>
                <HeroVisual />
              </Reveal>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-rule pt-4">
            <p className="meta max-w-[46ch] leading-[1.8] text-graphite">
              Based on clear thinking, careful design, and solid engineering.
            </p>
            <a
              href="#work"
              className="meta inline-flex min-h-11 items-center gap-3 text-graphite transition-colors hover:text-ink"
            >
              Scroll to work
              <ArrowDownRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="position-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead index="02" title="Premise" aside="A point of view" />

        <div className="mt-[clamp(2.25rem,5vw,4.5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-7 lg:col-span-8">
            <h2 id="position-title" className="display-l max-w-[18ch]">
              <MaskLines
                lines={[
                  "Most digital work stops",
                  <>
                    at the{" "}
                    <span className="serif-italic pr-[0.03em] font-normal">surface.</span>
                  </>,
                ]}
              />
            </h2>
          </div>

          <div className="prose-edit col-span-4 md:col-span-5 md:col-start-3 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <p>
                A website is the front door, but the business continues behind
                it: orders, records, messages, decisions. The interesting work
                is making those parts agree with each other.
              </p>
              <p>
                We are an independent company working across design and
                engineering. We take on a short list of projects and stay close
                to every decision, from the first question to the line of code
                that settles it.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] grid grid-cols-1 gap-y-8 md:grid-cols-3 md:gap-x-6">
          {disciplines.map((item, index) => (
            <Reveal key={item.index} className="border-t border-rule pt-5" delay={index * 0.05}>
              <p className="meta text-graphite">{item.index} / {item.title}</p>
              <h3 className="display-m mt-5">{item.title}</h3>
              <p className="mt-4 max-w-[34ch] text-[14.5px] leading-relaxed text-graphite">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead
          index="03"
          title="Selected work"
          aside={
            <Link href="/work" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-ink">
              All work
              <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          }
        />

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-4 gap-y-6 md:grid-cols-12 md:gap-x-6">
          <h2 id="work-title" className="display-l col-span-4 max-w-[10ch] md:col-span-6">
            Made to be used.
          </h2>
          <p className="col-span-4 max-w-[40ch] text-[15px] leading-relaxed text-graphite md:col-span-4 md:col-start-9 md:self-end">
            A small index of self-initiated concept studies. Each one explores
            how a business could look, work, and connect behind the surface.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          <Reveal>
            <ProjectCard project={relay} index={0} aspect="wide" />
          </Reveal>

          <div className="mt-[clamp(4rem,8vw,7rem)] grid grid-cols-4 gap-y-14 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
            <Reveal className="col-span-4 md:col-span-5 lg:col-span-6">
              <ProjectCard project={kiln} index={1} aspect="portrait" />
            </Reveal>
            <Reveal className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8 lg:mt-[18vw]" delay={0.08}>
              <ProjectCard project={meridian} index={2} aspect="landscape" />
            </Reveal>
          </div>
        </div>

        <p className="meta mt-16 max-w-[62ch] leading-[1.8] text-graphite">
          Concept work, made in-house and labelled honestly. Client projects are
          added only with permission.
        </p>
      </section>

      <SystemsSection />

      <section aria-labelledby="services-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead index="05" title="Disciplines" aside="Three areas, one practice" />

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-4 gap-y-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="services-title" className="display-l max-w-[10ch]">
              Design. Engineering. Systems.
            </h2>
            <p className="mt-7 max-w-[34ch] text-[15px] leading-relaxed text-graphite">
              The work is strongest when these are not handed off between
              separate teams. We keep them close, so the idea survives contact
              with reality.
            </p>
            <div className="mt-8">
              <ActionLink href="/services" variant="text">Services and approach</ActionLink>
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {disciplines.map((discipline) => (
              <article key={discipline.index} className="grid gap-4 border-t border-rule py-7 md:grid-cols-12 md:gap-x-6">
                <p className="meta text-graphite md:col-span-2">{discipline.index}</p>
                <div className="md:col-span-4">
                  <h3 className="display-m">{discipline.title}</h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-[15px] leading-relaxed text-graphite">{discipline.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {discipline.items.map((item) => (
                      <li key={item} className="meta text-ink/75">{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
            <div className="border-t border-rule" />
          </div>
        </div>
      </section>

      <ProcessSection />

      <section aria-labelledby="studio-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead index="07" title="Studio" aside="Independent by design" />

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-5">
            <StudioPlate />
          </Reveal>

          <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7">
            <h2 id="studio-title" className="display-l max-w-[12ch]">A small company, deliberately.</h2>
            <div className="prose-edit mt-7">
              <p>
                We take on a small number of projects and stay close to every
                decision. No account layer, no handoff, no work that nobody
                remembers making.
              </p>
              <p>
                The name means first moon. It is a reminder that the first
                version of anything is where its character is decided. We treat
                that version with the care of a final one.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-6">
              {[
                ["Independent", "Owned and run by the people doing the work"],
                ["Design + build", "One team from sketch to deployment"],
                ["Selective", "A short client list, by choice"],
                ["Systems-minded", "The seams, not just the surface"],
              ].map(([term, detail]) => (
                <div key={term} className="border-t border-rule py-4">
                  <dt className="text-[14px] font-medium tracking-[-0.01em]">{term}</dt>
                  <dd className="mt-1.5 text-[13px] leading-relaxed text-graphite">{detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <ActionLink href="/studio" variant="text">More about the studio</ActionLink>
            </div>
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
