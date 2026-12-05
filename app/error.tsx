"use client";

import { useEffect } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { ActionLink } from "@/components/ui/action-link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="wrap flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center py-[clamp(4rem,10vw,9rem)]">
      <p className="meta pt-3 text-graphite">
        <span className="text-ink">Error</span>
        <span className="mx-2">—</span>
        Something went wrong
      </p>

      <h1 className="display-l mt-[clamp(2.5rem,6vw,4.5rem)] max-w-[18ch]">
        This page could not be drawn.
      </h1>

      <p className="body-lg mt-6 max-w-[42ch] text-graphite">
        An unexpected error interrupted the page. Try again, or write to us and
        we will help.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Magnetic>
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-paper transition-colors hover:bg-graphite"
          >
            Try again
          </button>
        </Magnetic>
        <ActionLink href="/contact" variant="text">
          Contact the studio
        </ActionLink>
      </div>
    </div>
  );
}
