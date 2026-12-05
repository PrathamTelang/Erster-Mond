import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/motion/magnetic";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "light" | "text";
  className?: string;
  external?: boolean;
};

export function ActionLink({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
}: ActionLinkProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 text-[14px] font-medium tracking-[-0.005em] transition-colors duration-300";

  const styles = {
    solid:
      "rounded-full border border-ink bg-ink px-6 py-3.5 text-paper hover:bg-transparent hover:text-ink min-h-11",
    light:
      "rounded-full border border-ink bg-transparent px-6 py-3.5 text-ink hover:bg-ink hover:text-paper min-h-11",
    text: "link-underline py-1 text-ink hover:text-graphite min-h-11",
  }[variant];

  const content = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );

  const link = external ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {content}
    </Link>
  );

  return <Magnetic>{link}</Magnetic>;
}
