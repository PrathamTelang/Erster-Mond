"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { Wordmark } from "@/components/layout/wordmark";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
] as const;

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[70]">
      <div
        className={`transition-[background-color,border-color,backdrop-filter] duration-500 ease-out ${
          scrolled
            ? "border-b border-rule/70 bg-paper/78 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="wrap flex min-h-[var(--header-h)] items-center justify-between gap-4 py-2 sm:gap-8">
          <div className="flex shrink-0 items-center">
            <Wordmark className="text-[24px] md:text-[30px]" />
          </div>

          <nav
            aria-label="Primary"
            className="flex items-center justify-end gap-4 sm:gap-6 lg:gap-8"
          >
            {navItems.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <Magnetic key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`group relative inline-flex min-h-11 items-center text-[12px] uppercase tracking-[0.14em] transition-colors duration-300 sm:text-[13px] lg:text-[14px] lg:tracking-[0.16em] ${
                      current ? "text-ink" : "text-ink hover:text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[10px] left-0 h-px bg-current transition-[width,opacity] duration-300 ease-out ${
                        current
                          ? "w-full opacity-100"
                          : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                </Magnetic>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

