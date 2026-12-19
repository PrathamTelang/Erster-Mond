"use client";

import { useRef, useState } from "react";

type AurelVideoProps = {
  src?: string;
  children: React.ReactNode;
};

/**
 * The Aurel film sits over a coded plate. If the file is unavailable, or the
 * visitor prefers reduced motion, the plate remains as the finished visual.
 */
export function AurelVideo({
  src = "/assets/aurel/aurel.mp4",
  children,
}: AurelVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  function handleCanPlay() {
    setReady(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }

  return (
    <div className="absolute inset-0">
      {children}
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onCanPlay={handleCanPlay}
        aria-hidden="true"
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}
