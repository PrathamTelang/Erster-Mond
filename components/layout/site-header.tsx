"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Wordmark } from "@/components/layout/wordmark";
import { Magnetic } from "@/components/motion/magnetic";
import { site } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }

    if (!open) {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        if (Math.abs(delta) > 6) {
          setHidden(y > 160 && delta > 0 && !open);
          last = y;
        }
        frame = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-3 z-50 mx-auto w-[calc(100%_-_1.25rem)] max-w-[var(--max)] rounded-[1.75rem] bg-transparent backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:top-4 sm:w-[calc(100%_-_2rem)] lg:w-3/4 ${
          hidden ? "-translate-y-[200%]" : "translate-y-0"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-8">
          <Wordmark className="text-[17px] md:text-[18px]" />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                className="link-underline text-[13.5px] tracking-[-0.01em] text-ink transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-5">
            <span className="hidden sm:inline-flex">
              <Magnetic>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-paper transition-colors duration-300 hover:bg-graphite"
                >
                  Start a project
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </Magnetic>
            </span>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="group flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-ink transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="h-px w-full bg-ink transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="site-menu"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
        className="menu-dialog m-0 h-[100dvh] max-h-none w-full max-w-none border-0 bg-paper p-0 text-ink"
      >
        <div className="flex h-full flex-col">
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <Wordmark className="text-[17px] md:text-[18px]" markId="menu" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-11 items-center gap-2 text-[12.5px] uppercase tracking-[0.12em] text-graphite transition-colors hover:text-ink"
            >
              Close
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="wrap flex flex-1 flex-col justify-center py-10"
          >
            <ul className="space-y-1">
              {site.nav.map((item) => (
                <li key={item.href} className="menu-item overflow-hidden">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-2"
                  >
                    <span className="display-l text-[clamp(2.5rem,9vw,5rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="wrap flex shrink-0 flex-wrap items-center justify-between gap-6 py-6 text-[13px]">
            <div>
              <p className="meta mb-2 text-graphite">Enquiries</p>
              <a
                href={`mailto:${site.email}`}
                className="link-underline inline-flex min-h-11 items-center text-ink"
              >
                {site.email}
              </a>
            </div>
            <p className="meta text-graphite">{site.availability}</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
