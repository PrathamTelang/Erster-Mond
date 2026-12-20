"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { projects } from "@/lib/projects";
import { getLenis } from "@/lib/smooth-scroll";

const workProjects = projects.slice(0, 3);
const stageId = (slug: string) => `work-stage-${slug}`;

export function SelectedWork() {
  const [activeSlug, setActiveSlug] = useState(workProjects[0].slug);

  useEffect(() => {
    const panels = workProjects
      .map(({ slug }) => document.getElementById(stageId(slug)))
      .filter((panel): panel is HTMLElement => panel !== null);

    if (panels.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const top = visible[0];

        if (top) setActiveSlug(top.target.id.slice("work-stage-".length));
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  const scrollToStage = (slug: string) => {
    const target = document.getElementById(stageId(slug));
    if (!target) return;

    setActiveSlug(slug);

    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { offset: -112 });
      return;
    }

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate">
      <div
        aria-hidden="true"
        className="work-scrim pointer-events-none absolute inset-0 z-0"
      />

      <div className="wrap relative z-10 py-[clamp(5rem,10vw,9rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pt-3.5">
          <p className="meta text-ink">SELECTED WORK</p>
          <Magnetic>
            <Link
              href="/work"
              className="link-underline inline-flex min-h-11 items-center gap-1.5 text-ink"
            >
              All work
              <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
            </Link>
          </Magnetic>
        </div>

        <div className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <h2 id="work-title" className="display-l max-w-[10ch]">
              Made to be used.
            </h2>
            <p className="mt-6 max-w-[36ch] text-[20px] leading-relaxed text-ink-soft">
              Self-initiated concept studies in websites, software and systems.
            </p>

            <nav aria-label="Selected projects" className="mt-10 hidden lg:block">
              <ol className="border-t border-white/10">
                {workProjects.map((project, index) => {
                  const active = project.slug === activeSlug;

                  return (
                    <li key={project.slug}>
                      <button
                        type="button"
                        onClick={() => scrollToStage(project.slug)}
                        aria-current={active ? "true" : undefined}
                        className={`group flex w-full items-start gap-4 border-b border-white/10 py-5 text-left transition-opacity duration-300 ${
                          active
                            ? "opacity-100"
                            : "opacity-50 hover:opacity-80"
                        }`}
                      >
                        <span className="meta mt-1 w-6 shrink-0 text-ink-soft">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-2">
                            <span className="display-m text-ink">
                              {project.title}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                                active
                                  ? "bg-white opacity-100"
                                  : "bg-white/40 opacity-0"
                              }`}
                            />
                          </span>
                          <span className="mt-2 block max-w-[36ch] truncate text-[14px] leading-relaxed text-ink-soft">
                            {project.summary}
                          </span>
                          <span className="meta mt-3 block text-ink-soft">
                            {project.disciplines.slice(0, 2).join(" / ")} ·{" "}
                            {project.year}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-[clamp(4rem,8vw,8rem)]">
              {workProjects.map((project) => (
                <article
                  key={project.slug}
                  id={stageId(project.slug)}
                  className="scroll-mt-28"
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="group block"
                    aria-label={`${project.title} — ${project.kind.toLowerCase()} project`}
                  >
                    <div className="aspect-[16/10] border border-white/10 bg-black/60 p-3 sm:p-4">
                      <div className="relative h-full w-full overflow-hidden bg-paper-deep">
                        <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-visible:scale-[1.02]">
                          <ProjectVisual
                            variant={project.cover.variant}
                            alt={project.cover.alt}
                            showLabels={false}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>

                  <div className="mt-5 lg:hidden">
                    <div className="meta flex items-baseline justify-between gap-4 text-ink-soft">
                      <span>{project.kind}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="display-m mt-3 text-ink">{project.title}</h3>
                    <p className="mt-2 max-w-[48ch] text-[18px] leading-relaxed text-ink-soft">
                      {project.summary}
                    </p>
                    <p className="meta mt-3 text-ink-soft">
                      {project.disciplines.join(" / ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
