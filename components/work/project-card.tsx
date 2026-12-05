"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ProjectVisual } from "@/components/visuals/project-visual";
import type { Project } from "@/lib/projects";

type Aspect = "wide" | "portrait" | "landscape" | "square";

const aspectClass: Record<Aspect, string> = {
  wide: "aspect-[16/9]",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

type ProjectCardProps = {
  project: Project;
  index: number;
  aspect?: Aspect;
  className?: string;
};

export function ProjectCard({
  project,
  index,
  aspect = "wide",
  className = "",
}: ProjectCardProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 340, damping: 32, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 340, damping: 32, mass: 0.4 });

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = mediaRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  }

  return (
    <article className={className}>
      <Link
        href={`/work/${project.slug}`}
        className="group block"
        aria-label={`${project.title} â€” ${project.kind.toLowerCase()} project`}
      >
        <div className="meta flex items-baseline justify-between gap-4 border-t border-rule pt-3 text-graphite">
          <span>
            <span className="text-ink">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mx-2">/</span>
            {project.kind}
          </span>
          <span>{project.year}</span>
        </div>

        <div
          ref={mediaRef}
          onMouseMove={handleMove}
          className={`project-media relative mt-4 overflow-hidden bg-paper-deep ${aspectClass[aspect]}`}
        >
          <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-visible:scale-[1.025]">
            <ProjectVisual
              variant={project.cover.variant}
              alt={project.cover.alt}
            />
          </div>

          <motion.span
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            className="cursor-label pointer-events-none absolute left-0 top-0 z-10 hidden h-16 w-16 items-center justify-center rounded-full border border-ink/10 bg-paper text-ink"
          >
            <span className="meta">View</span>
          </motion.span>
        </div>

        <div className="mt-5 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
          <h3 className="display-m">{project.title}</h3>
          <p className="meta text-graphite">
            {project.disciplines.join(" / ")}
          </p>
        </div>
        <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-graphite">
          {project.premise}
        </p>
      </Link>
    </article>
  );
}



