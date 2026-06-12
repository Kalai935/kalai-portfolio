"use client";

import { useEffect, useRef } from "react";

/**
 * Looping ambient video that plays only while on screen and never blocks
 * the page: muted, inline, lazy, with no controls. Decorative only.
 */
export default function AmbientVideo({
  src,
  className,
  overlayClassName,
}: {
  src: string;
  className?: string;
  /** Optional gradient/dim overlay layered above the video. */
  overlayClassName?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // No motion — but hold a rich mid-video frame, not a black first frame
      const seek = () => {
        video.pause();
        video.currentTime = 2.5;
      };
      if (video.readyState >= 1) seek();
      else video.addEventListener("loadedmetadata", seek, { once: true });
      return;
    }

    // React doesn't reliably render the muted attribute into the DOM, and
    // browsers refuse to autoplay unmuted video — force it before play().
    video.muted = true;
    video.defaultMuted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Caller controls positioning (relative/absolute) via className —
  // hardcoding one here would clash and collapse the container.
  return (
    <div className={`overflow-hidden ${className ?? "relative"}`}>
      <video
        ref={ref}
        src={src}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {overlayClassName && <div className={`absolute inset-0 ${overlayClassName}`} />}
    </div>
  );
}
