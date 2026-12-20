"use client";

import {
  Component,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import Image from "next/image";
import dynamic from "next/dynamic";

const MODEL_URL = "/models/moon_small.glb";

const MoonCanvas = dynamic(() => import("@/components/visuals/moon-scene"), {
  ssr: false,
  loading: () => null,
});

/**
 * If WebGL or the model fails after capability detection, drop the canvas and
 * leave the still image in place instead of taking the page down.
 */
class CanvasBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Readiness lives inside the mounted canvas, so the still image stays up until
 * the real model has actually drawn a frame.
 */
function MoonCanvasLayer() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <div className={`moon-canvas${ready ? " is-ready" : ""}`}>
      <CanvasBoundary>
        <MoonCanvas onReady={handleReady} />
      </CanvasBoundary>
    </div>
  );
}

/** The 3D scene is skipped for reduced motion and constrained connections. */
const SCENE_QUERY = "(prefers-reduced-motion: no-preference)";

let webglSupport: boolean | null = null;

function hasWebGL() {
  if (webglSupport !== null) return webglSupport;

  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl2") || canvas.getContext("webgl");

    webglSupport = Boolean(context);
    (context as WebGLRenderingContext | null)
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
    canvas.width = 1;
    canvas.height = 1;
  } catch {
    webglSupport = false;
  }

  return webglSupport;
}

function getSceneSnapshot() {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia(SCENE_QUERY).matches) return false;

  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
      deviceMemory?: number;
    }
  ).connection;
  if (connection?.saveData) return false;
  if (connection?.effectiveType === "slow-2g") return false;
  if (connection?.effectiveType === "2g") return false;

  const deviceMemory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  if (typeof deviceMemory === "number" && deviceMemory < 2) return false;

  return hasWebGL();
}

function subscribeToSceneChange(onStoreChange: () => void) {
  const query = window.matchMedia(SCENE_QUERY);
  query.addEventListener("change", onStoreChange);

  return () => query.removeEventListener("change", onStoreChange);
}

let modelPrefetch: Promise<void> | null = null;

/**
 * Warm the GLB only when the 3D scene is actually allowed. This runs before
 * the dynamic scene chunk has finished loading, so download can overlap startup.
 */
function prefetchMoonModel() {
  if (typeof window === "undefined" || modelPrefetch) return;

  modelPrefetch = fetch(MODEL_URL, {
    priority: "low",
    credentials: "same-origin",
    cache: "force-cache",
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Moon model prefetch failed: ${response.status}`);
      }
      // Drain the body so the browser commits the response to cache.
      await response.arrayBuffer();
    })
    .catch(() => {
      // Allow a later retry if the warmup request fails.
      modelPrefetch = null;
    });
}

/**
 * One moon for the whole site. It is mounted in the root layout, so route
 * changes never rebuild the WebGL scene and the object stays suspended at the
 * centre of the viewport while the content moves over it.
 */
export function MoonBackdrop() {
  const enabled = useSyncExternalStore(
    subscribeToSceneChange,
    getSceneSnapshot,
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;
    prefetchMoonModel();
  }, [enabled]);

  return (
    <div className="moon-backdrop" aria-hidden="true">
      <div className="moon-media">
        <Image
          className="moon-still"
          src="/images/moon-hero.webp"
          alt=""
          width={2048}
          height={2048}
          sizes="180vh"
          quality={88}
          preload
          draggable={false}
        />

        {enabled ? <MoonCanvasLayer /> : null}
      </div>
    </div>
  );
}
