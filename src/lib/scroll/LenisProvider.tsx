"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { progressBus } from "./progress-bus";

/**
 * SIDDWELL — SMOOTH SCROLL ENGINE (Blueprint §4.1, §8.2)
 *
 * Lenis smooths native scroll into a virtual position that eases toward the
 * real one every frame. ONE requestAnimationFrame loop per site: it advances
 * Lenis, then pushes the smoothed value into the progress bus — read smoothed
 * scroll -> update the single source of truth, in the same tick.
 *
 * Reduced motion is a first-class VARIANT, not a disabled flag (§6, §8.9):
 * Lenis is skipped, native scroll drives the identical bus, so every
 * downstream subscriber behaves the same — just without smoothing.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let lenis: Lenis | null = null;

    const measure = () => progressBus.measure();

    if (!reduced) {
      lenis = new Lenis({
        // eases toward the real scroll each frame; carries most of the
        // "premium feel" (§4.1). Lower = heavier glide.
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
      });

      // Expose for programmatic scrollTo — which must feed the virtual value
      // rather than bypass it (§8.1).
      (window as Window & { __lenis?: Lenis }).__lenis = lenis;

      const loop = (time: number) => {
        lenis!.raf(time);
        progressBus.set(lenis!.scroll, lenis!.limit, lenis!.velocity);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    } else {
      // Native scroll, no smoothing. Same bus, same downstream contract.
      let last = window.scrollY;
      const loop = () => {
        const scroll = window.scrollY;
        const limit =
          document.documentElement.scrollHeight - window.innerHeight;
        progressBus.set(scroll, limit, scroll - last);
        last = scroll;
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    // Track geometry depends on layout — re-measure when it can shift.
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  return <>{children}</>;
}
