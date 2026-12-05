import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Self-initiated concept work by Erster Mond: an operations system, a ceramics storefront, an architecture practice site and a landscape journal. Each labelled as a concept.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Work — Index"
        aside="Four concepts · 2025—2026"
        lines={["Selected", "work."]}
        lede={
          <p>
            A small, honest index. The projects below are self-initiated
            concepts, each an argument about how a particular kind of business
            could present itself or work. Some are sites; some are the systems
            behind them. They are labelled as concepts everywhere they appear.
          </p>
        }
      />

      <section aria-label="Projects" className="wrap pb-[clamp(4rem,8vw,7rem)]">
        <ul className="space-y-[clamp(3.5rem,7vw,7rem)]">
          {projects.map((project, index) => (
            <li key={project.slug}>
              <Reveal>
                <article>
                  <Link
                    href={`/work/${project.slug}`}
                    className="group block"
                    aria-label={`${project.title} — ${project.kind.toLowerCase()} project`}
                  >
                    <div className="meta flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-rule pt-3 text-graphite">
                      <span className="flex items-baseline gap-4">
                        <span className="text-ink">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{project.kind}</span>
                        <span className="hidden sm:inline">
                          {project.disciplines.join(" / ")}
                        </span>
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <div className="relative mt-5 aspect-[16/10] overflow-hidden bg-paper-deep sm:aspect-[16/9]">
                      <div className="h-full w-full transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.02]">
                        <ProjectVisual
                          variant={project.cover.variant}
                          alt={project.cover.alt}
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center border border-ink/15 bg-paper text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-14 sm:w-14"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-4 gap-y-4 md:grid-cols-12">
                      <h2 className="display-l col-span-4 max-w-[12ch] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:translate-x-1 md:col-span-6">
                        {project.title}
                      </h2>
                      <p className="col-span-4 max-w-[38ch] text-[15px] leading-relaxed text-graphite md:col-span-5 md:col-start-8 md:pt-2">
                        {project.premise}
                      </p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(3.5rem,7vw,6rem)] border-t border-rule pt-5">
          <p className="meta max-w-[74ch] leading-[1.9] text-graphite">
            Every project in this index is concept work, made in-house without a
            client brief. No result, award, client or testimonial is claimed.
            Commissioned work is added only with permission.
          </p>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
