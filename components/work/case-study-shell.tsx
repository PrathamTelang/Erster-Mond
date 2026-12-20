import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

/**
 * The scrim sits between the fixed moon and case-study content. It is fixed so
 * the quieting stays consistent while a long article scrolls past the moon.
 */
export function CaseStudyShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="case-scrim" />
      <article className="case-study-content">{children}</article>
    </>
  );
}

/** One framed surface for every plate, screenshot and artifact preview. */
export function CaseMedia({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`aspect-[16/10] w-full rounded-xl border border-white/10 bg-[#0d0d0f] p-2.5 md:p-4 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-lg bg-[#0a0a0a]">
        {children}
      </div>
    </div>
  );
}

export function NextProject({ project }: { project: Project }) {
  return (
    <section className="case-wrap border-t border-white/10 pb-[clamp(4rem,8vw,7rem)] pt-[clamp(2.5rem,5vw,4rem)]">
      <Link href={`/work/${project.slug}`} className="group block min-h-11">
        <div className="meta flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 text-ink">
          <span>Next project</span>
          <span>
            {project.kind} · {project.year}
          </span>
        </div>
        <div className="mt-6 flex items-baseline justify-between gap-6">
          <span className="display-xl max-w-[12ch] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:translate-x-2">
            {project.title}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-8 w-8 shrink-0 text-ink transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 sm:h-12 sm:w-12"
          />
        </div>
      </Link>
    </section>
  );
}
