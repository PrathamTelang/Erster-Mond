import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { AurelCaseStudy } from "@/components/aurel/aurel-case-study";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectArtifact } from "@/components/visuals/project-artifact";
import { ProjectVisual } from "@/components/visuals/project-visual";
import {
  getNextProject,
  getProject,
  projects,
} from "@/lib/projects";

type CaseStudyProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} â€” Concept`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} â€” Concept â€” Erster Mond`,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getNextProject(project.slug);

  if (project.slug === "aurel") {
    return <AurelCaseStudy next={next} />;
  }

  return (
    <>
      <article>
        <header className="wrap pt-[clamp(2rem,4vw,3.5rem)]">
          <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3 text-ink">
            <Link
              href="/work"
              className="link-underline inline-flex min-h-11 items-center gap-2 text-ink"
            >
              <ArrowLeft aria-hidden="true" className="h-3 w-3" />
              All work
            </Link>
            <span className="flex flex-wrap gap-x-5 gap-y-1">
              <span>{project.kind}</span>
              <span>{project.year}</span>
              <span>{project.disciplines.join(" / ")}</span>
            </span>
          </div>

          <div className="mt-[clamp(2.5rem,6vw,5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-12 md:gap-x-6">
            <div className="col-span-4 md:col-span-8">
              <h1 className="display-xl">
                <MaskLines onLoad lines={[project.title]} delay={0.1} />
              </h1>
              <p className="body-lg mt-7 max-w-[40ch]">{project.premise}</p>
            </div>
          </div>

          <Reveal className="mt-[clamp(2.5rem,5vw,4.5rem)]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-paper-deep sm:aspect-[16/9]">
              <ProjectVisual
                variant={project.cover.variant}
                alt={project.cover.alt}
              />
            </div>
          </Reveal>
        </header>

        <section
          aria-labelledby="context-title"
          className="wrap py-[clamp(4rem,8vw,7rem)]"
        >
          <div className="grid grid-cols-4 gap-y-10 pt-4 md:grid-cols-12 md:gap-x-6">
            <div className="col-span-4 md:col-span-3">
              <h2 id="context-title" className="meta text-ink">
                Context
              </h2>
            </div>
            <div className="col-span-4 md:col-span-7 md:col-start-5 lg:col-span-6">
              <div className="prose-edit">
                {project.context.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="approach-title"
          className="wrap pb-[clamp(4rem,8vw,7rem)]"
        >
          <div className="pt-4">
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink">
              <h2 id="approach-title">Approach</h2>
            </div>
          </div>

          <div className="mt-[clamp(2.5rem,5vw,4rem)] space-y-[clamp(3.5rem,7vw,6rem)]">
            {project.approach.map((item, index) => {
              const reversed = index % 2 === 1;

              return (
                <Reveal key={item.title}>
                  <div className="grid grid-cols-4 items-center gap-y-6 md:grid-cols-12 md:gap-x-6">
                    <div
                      className={`col-span-4 md:col-span-7 ${
                        reversed ? "md:order-2 md:col-start-6" : ""
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-paper-deep">
                        <ProjectVisual variant={item.variant} alt={item.alt} />
                      </div>
                    </div>
                    <div
                      className={`col-span-4 md:col-span-4 ${
                        reversed
                          ? "md:order-1 md:col-start-1"
                          : "md:col-start-9"
                      }`}
                    >
                      <h3 className="display-m mt-4 max-w-[16ch]">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-[40ch] text-[20px] leading-relaxed text-ink">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {project.artifact ? (
          <section
            aria-labelledby="artifact-title"
            className="bg-paper-deep/70 py-[clamp(3.5rem,7vw,6rem)]"
          >
            <div className="wrap">
              <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink">
                <h2 id="artifact-title">Artifact</h2>
              </div>

              <Reveal className="mx-auto mt-10 max-w-[1020px]">
                <ProjectArtifact variant={project.artifact} />
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="wrap pb-[clamp(4rem,8vw,7rem)]">
          <Link
            href={`/work/${next.slug}`}
            className="group block pt-5"
          >
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink">
              <span>Next project</span>
              <span>
                {next.kind} Â· {next.year}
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

      <ContactCta />
    </>
  );
}


