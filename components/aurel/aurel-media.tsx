import { ProjectVisual } from "@/components/visuals/project-visual";
import { aurelMedia, type AurelMediaKey } from "@/lib/aurel";

/**
 * Single media switch for the Aurel page. The coded plates stand in until the
 * project photographs arrive; swap the render here and every slot updates.
 */
export function AurelMedia({
  id,
  className = "",
}: {
  id: AurelMediaKey;
  className?: string;
}) {
  const media = aurelMedia[id];

  if ("src" in media) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.src}
        alt={media.alt}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <ProjectVisual
      variant={media.variant}
      alt={media.alt}
      showLabels={false}
      className={className}
    />
  );
}
