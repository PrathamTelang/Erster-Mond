import Link from "next/link";
import { PhaseMark } from "@/components/ui/phase-mark";

type WordmarkProps = {
  className?: string;
  markId?: string;
  onNavigate?: () => void;
};

export function Wordmark({
  className = "",
  markId = "header",
  onNavigate,
}: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="Erster Mond — home"
      onClick={onNavigate}
      className={`group inline-flex min-h-11 items-center gap-[0.34em] whitespace-nowrap ${className}`}
    >
      <span className="inline-flex items-start font-medium tracking-[-0.035em] text-current">
        Erster Mond
        <span
          aria-hidden="true"
          className="ml-[0.28em] mt-[0.45em] text-[0.34em] leading-none tracking-[0] text-current/70"
        >
          &reg;
        </span>
      </span>
      <PhaseMark
        id={markId}
        className="h-[0.42em] w-[0.42em] shrink-0 text-current transition-transform duration-500 ease-out group-hover:rotate-[24deg]"
      />
    </Link>
  );
}
