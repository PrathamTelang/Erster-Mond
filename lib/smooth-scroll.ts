import type Lenis from "lenis";

/**
 * The full-screen menu needs to stop the smooth-scroll instance while it owns
 * the screen; otherwise Lenis keeps scrolling the page behind the dialog.
 * SmoothScroll registers its instance here, and the menu stops/starts it.
 */
let instance: Lenis | null = null;

export function registerLenis(next: Lenis | null): void {
  instance = next;
}

export function getLenis(): Lenis | null {
  return instance;
}

export function stopPageScroll(): void {
  instance?.stop();
}

export function startPageScroll(): void {
  instance?.start();
}
