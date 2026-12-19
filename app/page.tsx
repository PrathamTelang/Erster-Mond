import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHead } from "@/components/ui/section-head";
import { ProjectCard } from "@/components/work/project-card";
import { StudioPlate } from "@/components/visuals/studio-plate";
import { projects } from "@/lib/projects";

export default function HomePage() {
  const [relay, aurel, meridian] = projects;

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="hero relative isolate overflow-hidden"
      >
        <div className="hero-shell wrap relative z-10 flex min-h-[calc(100svh-var(--header-h))] flex-col items-start pb-6 pt-[clamp(1.25rem,3vw,2.5rem)] text-left">
          <div className="hero-copy my-auto flex w-full flex-col items-start pt-[clamp(2.5rem,7vh,5rem)]">
            <h1
              id="hero-title"
              aria-label="We make digital matter."
              className="display-hero"
            >
              <MaskLines
                className="flex flex-col items-start"
                lineClassName="whitespace-nowrap"
                onLoad
                delay={0.1}
                lines={[
                  "We make",
                  <span
                    key="digital-matter"
                    className="inline-block bg-ink pt-[0.1em] leading-[0.82] text-paper"
                  >
                    digital matter.
                  </span>,
                ]}
              />
            </h1>


          </div>
        </div>
      </section>

      <section aria-labelledby="statement-title" className="wrap py-[clamp(2rem,4vw,3.5rem)]">
        <h2 id="statement-title" className="display-l w-full">
          <MaskLines
            lines={[
              "Making the internet a little less boring, one brand at a time",
            ]}
          />
        </h2>
        <p className="mt-6 max-w-[62ch] text-[20px] leading-relaxed text-ink md:text-[20px]">
          We work with ambitious people and brands who want to do things
          differently. From building standout identities to crafting digital
          experiences, we mix good ideas, thoughtful design and technology to
          make things that actually matter.
        </p>
      </section>

      <section id="work" aria-labelledby="work-title" className="wrap py-[clamp(5rem,10vw,9rem)]">
        <SectionHead
          title="Selected work"
          aside={
            <Magnetic>
              <Link href="/work" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-ink">
                All work
                <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </Link>
            </Magnetic>
          }
        />

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-4 gap-y-6 md:grid-cols-12 md:gap-x-6">
          <h2 id="work-title" className="display-l col-span-4 max-w-[10ch] md:col-span-6">
            Made to be used.
          </h2>
          <p className="col-span-4 max-w-[40ch] text-[20px] leading-relaxed text-ink md:col-span-4 md:col-start-9 md:self-end">
            Self-initiated concept studies in websites, software and systems.
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
          <Reveal>
            <ProjectCard project={relay} aspect="wide" />
          </Reveal>

          <div className="mt-[clamp(4rem,8vw,7rem)] grid grid-cols-4 gap-y-14 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
            <Reveal className="col-span-4 md:col-span-5 lg:col-span-6">
              <ProjectCard project={aurel} aspect="portrait" />
            </Reveal>
            <Reveal className="col-span-4 md:col-span-3 md:col-start-6 lg:col-span-5 lg:col-start-8 lg:mt-[18vw]" delay={0.08}>
              <ProjectCard project={meridian} aspect="landscape" />
            </Reveal>
          </div>
        </div>
      </section>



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



