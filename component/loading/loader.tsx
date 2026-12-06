"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const lenis = useLenis();
  const isReload = useRef(false);

  useEffect(() => {
    const navigationEntry = performance.getEntriesByType(
      "navigation",
    )[0] as PerformanceNavigationTiming | undefined;
    isReload.current = navigationEntry?.type === "reload";
    if (!isReload.current) return;

    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
  }, [lenis]);

  useEffect(() => {
    if (isLoading || !isReload.current) return;

    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
  }, [isLoading, lenis]);

  useEffect(() => {
    const shownAt = performance.now();
    let hideTimeout: number | undefined;
    let dismissalScheduled = false;

    const dismissAfterMinimumDuration = () => {
      if (dismissalScheduled) return;
      dismissalScheduled = true;

      const remaining = Math.max(0, 2000 - (performance.now() - shownAt));
      hideTimeout = window.setTimeout(() => setIsLoading(false), remaining);
    };

    const videoElement = document.getElementById("lightfall-background-video");
    if (!(videoElement instanceof HTMLVideoElement)) {
      console.error("The Lightfall background video element was not found.");
      dismissAfterMinimumDuration();
      return () => {
        if (hideTimeout !== undefined) window.clearTimeout(hideTimeout);
      };
    }
    const video = videoElement;
    let initialUpdateFrame = 0;

    const finishLoading = () => {
      setProgress(100);
      dismissAfterMinimumDuration();
    };

    const updateProgress = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      let bufferedDuration = 0;
      for (let index = 0; index < video.buffered.length; index += 1) {
        bufferedDuration +=
          video.buffered.end(index) - video.buffered.start(index);
      }

      const ratio = Math.min(bufferedDuration / duration, 1);
      setProgress(Math.min(Math.floor(ratio * 100), 90));

      if (ratio >= 0.999) finishLoading();
    };

    const handleError = () => {
      console.error("The Lightfall background video failed to load.", video.error);
      dismissAfterMinimumDuration();
    };

    if (video.error) {
      initialUpdateFrame = window.requestAnimationFrame(handleError);
    } else {
      video.addEventListener("progress", updateProgress);
      video.addEventListener("loadedmetadata", updateProgress);
      video.addEventListener("durationchange", updateProgress);
      video.addEventListener("canplaythrough", updateProgress);
      video.addEventListener("error", handleError);
      initialUpdateFrame = window.requestAnimationFrame(updateProgress);
    }

    return () => {
      window.cancelAnimationFrame(initialUpdateFrame);
      if (hideTimeout !== undefined) window.clearTimeout(hideTimeout);
      video.removeEventListener("progress", updateProgress);
      video.removeEventListener("loadedmetadata", updateProgress);
      video.removeEventListener("durationchange", updateProgress);
      video.removeEventListener("canplaythrough", updateProgress);
      video.removeEventListener("error", handleError);
    };
  }, []);

  return (
    <div
      aria-hidden={!isLoading}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black px-6 text-red-500 transition-opacity duration-500 ${
        isLoading ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="w-full max-w-sm text-center">
        <p className="font-fs text-3xl tracking-[0.2em] sm:text-4xl">
          ESAMMELAN&apos;26
        </p>
        <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-red-400/75">
          Loading experience
        </p>
        <div
          aria-label="Background video loading progress"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={progress}
          className="mt-8 h-1.5 overflow-hidden rounded-full bg-red-950"
          role="progressbar"
        >
          <div
            className="h-full rounded-full bg-red-500 transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-sm tabular-nums">{progress}%</p>
      </div>
    </div>
  );
}
