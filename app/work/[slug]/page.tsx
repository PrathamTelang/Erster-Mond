import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { MaskLines } from "@/components/motion/mask-lines";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { ProjectArtifact } from "@/components/visuals/project-artifact";
import { ProjectVisual } from "@/components/visuals/project-visual";
import {
  getNextProject,
  getProject,
  projects,
  type Project,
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
    title: `${project.title} — Concept`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — Concept — Erster Mond`,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
  };
}

function FactList({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-3 gap-x-8 gap-y-5 lg:grid-cols-1">
      {project.build.facts.map((fact) => (
        <div key={fact.label} className="border-t border-rule pt-3">
          <dt className="meta text-graphite">{fact.label}</dt>
          <dd className="mt-2 text-[14px] leading-snug">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function CaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getNextProject(project.slug);

  return (
    <>
      <article>
        <header className="wrap pt-[clamp(2rem,4vw,3.5rem)]">
          <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-rule pt-3 text-graphite">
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
              <p className="meta mb-4 text-graphite">
                {project.kind} — self-initiated
              </p>
              <h1 className="display-xl">
                <MaskLines onLoad lines={[project.title]} delay={0.1} />
              </h1>
              <p className="body-lg mt-7 max-w-[40ch]">{project.premise}</p>
            </div>

            <p className="meta col-span-4 max-w-[30ch] self-end leading-[1.9] text-graphite md:col-span-3 md:col-start-10">
              {project.kind} project. No client brief, no commercial
              relationship. Realised as an internal study.
            </p>
          </div>

          <Reveal className="mt-[clamp(2.5rem,5vw,4.5rem)]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-paper-deep sm:aspect-[16/9]">
              <ProjectVisual
                variant={project.cover.variant}
                alt={project.cover.alt}
              />
            </div>
            <div className="meta mt-3 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
              <span>{project.cover.alt}</span>
              <span>Fig. 01</span>
            </div>
          </Reveal>
        </header>

        <section
          aria-labelledby="context-title"
          className="wrap py-[clamp(4rem,8vw,7rem)]"
        >
          <div className="grid grid-cols-4 gap-y-10 border-t border-rule pt-4 md:grid-cols-12 md:gap-x-6">
            <div className="col-span-4 md:col-span-3">
              <h2 id="context-title" className="meta text-graphite">
                <span className="text-ink">01</span>
                <span className="mx-2">—</span>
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
            <div className="col-span-4 md:col-span-7 md:col-start-5 lg:col-span-2 lg:col-start-11">
              <FactList project={project} />
            </div>
          </div>
        </section>

        <section
          aria-labelledby="approach-title"
          className="wrap pb-[clamp(4rem,8vw,7rem)]"
        >
          <div className="border-t border-rule pt-4">
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
              <h2 id="approach-title">
                <span className="text-ink">02</span>
                <span className="mx-2">—</span>
                Approach
              </h2>
              <span>Three decisions</span>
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
                      <p className="meta text-graphite">
                        {String(index + 1).padStart(2, "0")} / 03
                      </p>
                      <h3 className="display-m mt-4 max-w-[16ch]">
                        {item.title}
                      </h3>
                      <p className="mt-4 max-w-[40ch] text-[15px] leading-relaxed text-graphite">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="artifact-title"
          className="border-y border-rule bg-paper-deep py-[clamp(3.5rem,7vw,6rem)]"
        >
          <div className="wrap">
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
              <h2 id="artifact-title">
                <span className="text-ink">03</span>
                <span className="mx-2">—</span>
                Artifact
              </h2>
              <span>Concept interface, not a live site</span>
            </div>

            <Reveal className="mx-auto mt-10 max-w-[1020px]">
              <ProjectArtifact variant={project.artifact} />
            </Reveal>
          </div>
        </section>

        <section
          aria-labelledby="build-title"
          className="wrap py-[clamp(4rem,8vw,7rem)]"
        >
          <div className="border-t border-rule pt-4">
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
              <h2 id="build-title">
                <span className="text-ink">04</span>
                <span className="mx-2">—</span>
                Build
              </h2>
              <span>{project.role}</span>
            </div>
          </div>

          <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-4 gap-y-10 md:grid-cols-12 md:gap-x-6">
            <div className="col-span-4 md:col-span-5">
              <Reveal>
                <p className="display-m max-w-[18ch]">{project.build.intro}</p>
              </Reveal>
            </div>

            <div className="col-span-4 md:col-span-5 md:col-start-8">
              <ul>
                {project.build.notes.map((note, index) => (
                  <li
                    key={note.slice(0, 24)}
                    className="flex gap-4 border-t border-rule py-4 first:border-t-0 first:pt-0"
                  >
                    <span className="meta shrink-0 text-graphite">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14.5px] leading-relaxed text-graphite">
                      {note}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-4 gap-y-8 border-t border-rule pt-5 md:grid-cols-12 md:gap-x-6">
            <div className="col-span-4 md:col-span-3">
              <p className="meta text-graphite">Credits</p>
            </div>
            <dl className="col-span-4 grid gap-x-8 gap-y-3 sm:grid-cols-3 md:col-span-8 md:col-start-5">
              {project.credits.map((credit) => (
                <div key={credit.label}>
                  <dt className="meta text-graphite">{credit.label}</dt>
                  <dd className="mt-1.5 text-[14px]">{credit.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          aria-labelledby="gallery-title"
          className="wrap pb-[clamp(4rem,8vw,7rem)]"
        >
          <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-rule pt-4 text-graphite">
            <h2 id="gallery-title">
              <span className="text-ink">05</span>
              <span className="mx-2">—</span>
              Plates
            </h2>
            <span>Two studies</span>
          </div>

          <div className="mt-[clamp(2rem,4vw,3rem)] grid grid-cols-1 gap-6 sm:grid-cols-2">
            {project.gallery.map((plate) => (
              <Reveal key={plate.index}>
                <figure>
                  <div className="aspect-[4/3] overflow-hidden bg-paper-deep">
                    <ProjectVisual variant={plate.variant} alt={plate.alt} />
                  </div>
                  <figcaption className="meta mt-3 flex items-baseline justify-between gap-4 text-graphite">
                    <span>
                      {plate.index} / {plate.label}
                    </span>
                    <span>Erster Mond</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="wrap pb-[clamp(4rem,8vw,7rem)]">
          <Link
            href={`/work/${next.slug}`}
            className="group block border-t border-rule pt-5"
          >
            <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-graphite">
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
                className="h-8 w-8 shrink-0 text-graphite transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink sm:h-12 sm:w-12"
              />
            </div>
          </Link>
        </section>
      </article>

      <ContactCta />
    </>
  );
}
