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
import { services } from "@/lib/services";

export default function HomePage() {
  const [relay, kiln, meridian] = projects;

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-rule">
        <div className="wrap flex flex-col pb-6 pt-[clamp(1.5rem,3.2vw,2.75rem)] lg:min-h-[calc(100svh-var(--header-h))] lg:pb-6">
          <div className="flex flex-1 flex-col">
            <div className="hero-copy flex flex-1 flex-col">
              <p className="meta text-graphite">
                Independent creative technology company
              </p>

              <h1
                id="hero-title"
                aria-label="Websites. Software. Systems."
                className="display-hero mt-[clamp(1.5rem,2.5vw,2.5rem)] lg:pb-[0.3em]"
              >
                <MaskLines
                  className="flex flex-col"
                  onLoad
                  delay={0.1}
                  lines={[
                    "Websites.",
                    "Software.",
                    <span key="systems" className="serif-italic font-normal">
                      Systems.
                    </span>,
                  ]}
                />
              </h1>

              <div className="mt-10 flex flex-col gap-7 border-t border-rule pt-5 lg:mt-auto lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:pt-6">
                <p className="max-w-[34ch] text-[15px] leading-[1.6] text-graphite">
                  We build digital experiences and systems that move businesses
                  forward.
                </p>
                <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                  <ActionLink href="/work">Selected work</ActionLink>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex items-center border-t border-rule pt-4 lg:mt-8">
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
        <SectionHead title="Premise" aside="A point of view" />

        <div className="mt-[clamp(2.25rem,5vw,4.5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-7 lg:col-span-8">
            <h2 id="position-title" className="display-l max-w-[18ch]">
              <MaskLines
                lines={[
                  "Most digital work stops",
                  <span key="surface">
                    at the{" "}
                    <span className="serif-italic pr-[0.03em] font-normal">surface.</span>
                  </span>,
                ]}
              />
            </h2>
          </div>

          <div className="prose-edit col-span-4 md:col-span-5 md:col-start-3 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <p>
                A website is the front door. The work continues behind it:
                orders, records, decisions.
              </p>
              <p>
                We design and build the whole thing, so those parts agree.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead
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
            Self-initiated concept studies in websites, software and systems.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          <Reveal>
            <ProjectCard project={relay} aspect="wide" />
          </Reveal>

          <div className="mt-[clamp(4rem,8vw,7rem)] grid grid-cols-4 gap-y-14 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
            <Reveal className="col-span-4 md:col-span-5 lg:col-span-6">
              <ProjectCard project={kiln} aspect="portrait" />
            </Reveal>
            <Reveal className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8 lg:mt-[18vw]" delay={0.08}>
              <ProjectCard project={meridian} aspect="landscape" />
            </Reveal>
          </div>
        </div>
      </section>

      <SystemsSection />

      <section aria-labelledby="services-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead
          title="Disciplines"
          aside={
            <Link href="/services" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-ink">
              All services
              <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          }
        />

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-4 gap-y-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <h2 id="services-title" className="display-l max-w-[10ch]">
              Design. Engineering. Systems.
            </h2>
            <p className="mt-7 max-w-[34ch] text-[15px] leading-relaxed text-graphite">
              One team from first question to launch.
            </p>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {services.map((service) => (
              <article key={service.slug} className="grid gap-4 border-t border-rule py-7 md:grid-cols-12 md:gap-x-6">
                <div className="md:col-span-4">
                  <h3 className="display-m">{service.title}</h3>
                </div>
                <div className="md:col-span-8">
                  <p className="max-w-[42ch] text-[15px] leading-relaxed text-graphite">{service.summary}</p>
                </div>
              </article>
            ))}
            <div className="border-t border-rule" />
          </div>
        </div>
      </section>

      <ProcessSection />

      <section aria-labelledby="studio-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead title="Studio" aside="Independent by design" />

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
          <Reveal className="col-span-4 md:col-span-4 lg:col-span-5">
            <StudioPlate />
          </Reveal>

          <div className="col-span-4 md:col-span-4 lg:col-span-6 lg:col-start-7 md:self-end">
            <h2 id="studio-title" className="display-l max-w-[12ch]">A small company, deliberately.</h2>
            <div className="prose-edit mt-7">
              <p>
                We take on a small number of projects and stay close to every
                decision. No account layer, no handoff, no work that nobody
                remembers making.
              </p>
            </div>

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
