import Link from "next/link";
import { PhaseMark } from "@/components/ui/phase-mark";

type WordmarkProps = {
  className?: string;
  markId?: string;
};

export function Wordmark({ className = "", markId = "header" }: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="Erster Mond — home"
      className={`group inline-flex min-h-11 items-center gap-[0.14em] whitespace-nowrap ${className}`}
    >
      <span className="font-medium tracking-[-0.03em]">Erster Mond</span>
      <PhaseMark
        id={markId}
        className="h-[0.42em] w-[0.42em] shrink-0 text-current transition-transform duration-500 ease-out group-hover:rotate-[24deg]"
      />
    </Link>
  );
}
