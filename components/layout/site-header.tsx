"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { SoundToggle } from "@/components/audio/sound-toggle";
import { useSound } from "@/components/audio/sound-provider";
import { Magnetic } from "@/components/motion/magnetic";
import { SiteMenu } from "@/components/layout/site-menu";
import { Wordmark } from "@/components/layout/wordmark";
import { primaryNav } from "@/lib/nav";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { play } = useSound();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const openMenu = useCallback(() => {
    play("menu-open");
    setMenuOpen(true);
  }, [play]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70]">
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-500 ease-out ${
            scrolled
              ? "border-b border-rule/70 bg-paper/78 backdrop-blur-md"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <div className="wrap flex min-h-[var(--header-h)] items-center justify-between gap-4 py-2 sm:gap-6 lg:gap-8">
            <div className="flex shrink-0 items-center">
              <Wordmark className="text-[24px] md:text-[30px]" />
            </div>

            <div className="flex items-center gap-3 sm:gap-4 lg:gap-7">
              <nav
                aria-label="Primary"
                className="hidden items-center justify-end gap-4 sm:flex lg:gap-8"
              >
                {primaryNav.map((item) => {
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

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px bg-rule/80 lg:block"
              />

              <SoundToggle />

              <button
                type="button"
                onClick={openMenu}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                aria-haspopup="dialog"
                aria-label="Open menu"
                className="group flex h-11 w-11 items-center justify-center sm:hidden"
              >
                <span className="flex w-5 flex-col gap-[5px]">
                  <span className="h-px w-full bg-ink transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="h-px w-full bg-ink transition-transform duration-300 group-hover:-translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <SiteMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
