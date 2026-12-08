"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { X } from "lucide-react";
import { useSound } from "@/components/audio/sound-provider";
import { Wordmark } from "@/components/layout/wordmark";
import { primaryNav } from "@/lib/nav";
import { site } from "@/lib/site";
import { startPageScroll, stopPageScroll } from "@/lib/smooth-scroll";

type SiteMenuProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Native dialog, so focus trapping, Escape and inert background content come
 * from the platform. The close is held for one short beat so the exit reads as
 * a transition rather than a hard cut.
 */
export function SiteMenu({ open, onClose }: SiteMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { play } = useSound();

  const close = useCallback(
    (withSound = true) => {
      if (withSound) play("menu-close");
      onClose();
    },
    [onClose, play],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const unlock = () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      startPageScroll();
    };

    if (open) {
      dialog.removeAttribute("data-closing");
      stopPageScroll();

      if (!dialog.open) {
        dialog.showModal();
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    if (!dialog.open) {
      unlock();
      return;
    }

    dialog.setAttribute("data-closing", "");
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 340;

    const timer = window.setTimeout(() => {
      dialog.removeAttribute("data-closing");
      if (dialog.open) dialog.close();
      unlock();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      startPageScroll();
    };
  }, []);

  /* If the viewport grows into the desktop nav while the menu is open, put the
     dialog away without making a sound. */
  useEffect(() => {
    if (!open) return;

    const query = window.matchMedia("(min-width: 640px)");
    const onChange = () => {
      if (query.matches) onClose();
    };

    if (query.matches) onClose();
    query.addEventListener("change", onChange);

    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <dialog
      ref={dialogRef}
      id="site-menu"
      aria-label="Site menu"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      className="menu-dialog m-0 h-[100dvh] max-h-none w-full max-w-none border-0 bg-paper p-0 text-ink"
    >
      <div
        className="flex h-full flex-col overflow-y-auto overscroll-contain"
        data-lenis-prevent
      >
        <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between">
          <Wordmark
            className="text-[24px] md:text-[30px]"
            markId="menu"
            onNavigate={() => close()}
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => close()}
            aria-label="Close menu"
            className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-ink transition-opacity duration-300 hover:opacity-60"
          >
            Close
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <nav
          aria-label="Primary"
          className="wrap flex flex-1 flex-col justify-center py-[clamp(2rem,8vh,5rem)]"
        >
          <ul>
            {primaryNav.map((item, index) => (
              <li
                key={item.href}
                className="menu-item"
                style={{ "--menu-index": index } as CSSProperties}
              >
                <Link
                  href={item.href}
                  onClick={() => close()}
                  className="group flex items-baseline gap-4 border-b border-rule/60 py-[clamp(0.5rem,1.6vh,1rem)]"
                >
                  <span className="meta w-6 shrink-0 text-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="display-l inline-block max-w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:translate-x-2 motion-safe:group-focus-visible:translate-x-2">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap flex shrink-0 flex-col gap-6 pb-8 pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="meta text-ink">Enquiries</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline mt-2 inline-flex min-h-11 items-center text-[15px] text-ink"
            >
              {site.email}
            </a>
          </div>
          <p className="meta text-ink">{site.availability}</p>
        </div>
      </div>
    </dialog>
  );
}
