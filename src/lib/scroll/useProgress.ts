"use client";

import { useEffect, useRef } from "react";
import { progressBus, type FrameState } from "./progress-bus";

/**
 * SIDDWELL — scroll subscription hooks (Blueprint §8.2, §8.8)
 *
 * These bind React to the progress bus WITHOUT re-rendering on every frame:
 * the callbacks fire outside React render and you mutate refs (transform,
 * opacity, textContent) imperatively — the performant path the DOM overlay
 * uses to stay in lockstep with the 3D stage. React state per frame is the
 * classic jank source; we avoid it by design.
 */

/**
 * Register a chapter timeline and receive its normalized progress (0..1)
 * whenever it changes. Attach the returned ref to the tall wrapper element
 * whose pinned range IS the timeline.
 */
export function useTrack(
  id: string,
  vh: number,
  onProgress: (p: number) => void,
) {
  const ref = useRef<HTMLDivElement>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const unregister = progressBus.register({ id, el, vh });
    const unsub = progressBus.onTrack(id, (p) => cb.current(p));
    return () => {
      unsub();
      unregister();
    };
  }, [id, vh]);

  return ref;
}

/** Subscribe to the global frame (fires every frame — for idle life + HUDs). */
export function useFrame(onFrame: (f: FrameState) => void) {
  const cb = useRef(onFrame);
  cb.current = onFrame;
  useEffect(() => progressBus.onFrame((f) => cb.current(f)), []);
}
