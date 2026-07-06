/**
 * SIDDWELL — THE PROGRESS BUS
 * =====================================================================
 * The single source of timing truth (Blueprint §8.8 layer 1, §5.1, §10.4).
 *
 * ONE smoothed scroll value per frame flows in via `set()` (fed from Lenis
 * output — never raw window.scrollY, never wall-clock time). From it the bus
 * derives:
 *   - a global normalized progress (0..1) across the whole document, and
 *   - a per-chapter normalized progress (0..1) for every registered "track".
 *
 * Camera, lights, particles, object tracks, and DOM overlays all subscribe
 * to THIS — so a light dimming in 3D and a caption fading in the DOM read
 * the identical value in the same tick. Deterministic and reversible:
 * progress is a pure function of scroll position, so scroll-up retraces
 * scroll-down exactly (§4.8, §8.9 — no IntersectionObserver drift).
 *
 * Framework-agnostic on purpose (no React) — the 3D layer imports it too.
 * =================================================================== */

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

export interface FrameState {
  /** smoothed scroll position in px (Lenis output) */
  scroll: number;
  /** smoothed scroll velocity */
  velocity: number;
  /** maximum scroll in px */
  limit: number;
  /** global normalized progress 0..1 */
  progress: number;
  /** +1 scrolling down, -1 up, 0 at rest */
  direction: -1 | 0 | 1;
}

export interface TrackConfig {
  /** stable id, e.g. "ch0" */
  id: string;
  /** the tall wrapper element whose pinned range defines the timeline */
  el: HTMLElement;
  /** pin depth in viewport-heights (reference only; math uses real height) */
  vh: number;
}

type TrackListener = (progress: number) => void;
type FrameListener = (frame: FrameState) => void;

interface Track extends TrackConfig {
  /** absolute scroll offset where progress = 0 */
  start: number;
  /** scroll distance over which progress travels 0 -> 1 */
  distance: number;
  progress: number;
  listeners: Set<TrackListener>;
}

class ProgressBus {
  private tracks = new Map<string, Track>();
  private frameListeners = new Set<FrameListener>();

  frame: FrameState = {
    scroll: 0,
    velocity: 0,
    limit: 0,
    progress: 0,
    direction: 0,
  };

  /** Register a chapter timeline. Returns an unregister fn. */
  register(cfg: TrackConfig): () => void {
    const track: Track = {
      ...cfg,
      start: 0,
      distance: 1,
      progress: 0,
      listeners: new Set(),
    };
    this.tracks.set(cfg.id, track);
    this.measureTrack(track);
    // seed with current scroll so a late-mounting track is immediately correct
    track.progress = this.computeTrackProgress(track);
    return () => {
      this.tracks.delete(cfg.id);
    };
  }

  /** Subscribe to a track's normalized progress. Fires only on change. */
  onTrack(id: string, cb: TrackListener): () => void {
    const t = this.tracks.get(id);
    if (!t) return () => {};
    t.listeners.add(cb);
    cb(t.progress);
    return () => {
      t.listeners.delete(cb);
    };
  }

  /** Subscribe to the global frame. Fires EVERY frame (drives idle life). */
  onFrame(cb: FrameListener): () => void {
    this.frameListeners.add(cb);
    cb(this.frame);
    return () => {
      this.frameListeners.delete(cb);
    };
  }

  getTrackProgress(id: string): number {
    return this.tracks.get(id)?.progress ?? 0;
  }

  private computeTrackProgress(t: Track): number {
    return clamp((this.frame.scroll - t.start) / t.distance);
  }

  private measureTrack(t: Track) {
    const vh = window.innerHeight;
    const rect = t.el.getBoundingClientRect();
    // absolute top of the wrapper, independent of current scroll
    t.start = rect.top + window.scrollY;
    // real scrollable pin distance — robust to exact CSS height
    t.distance = Math.max(1, t.el.offsetHeight - vh);
  }

  /** Recompute all track geometry (call on resize / font load / layout shift). */
  measure() {
    for (const t of this.tracks.values()) this.measureTrack(t);
  }

  /**
   * The single per-frame entry point. Called once per rAF tick by the scroll
   * provider with the smoothed scroll value. Recomputes everything and
   * notifies subscribers — read -> update -> notify, all in one tick (§8.2).
   */
  set(scroll: number, limit: number, velocity: number) {
    const direction: -1 | 0 | 1 = velocity > 0.01 ? 1 : velocity < -0.01 ? -1 : 0;
    this.frame = {
      scroll,
      velocity,
      limit,
      progress: limit > 0 ? clamp(scroll / limit) : 0,
      direction,
    };

    for (const t of this.tracks.values()) {
      const p = this.computeTrackProgress(t);
      if (p !== t.progress) {
        t.progress = p;
        for (const l of t.listeners) l(p);
      }
    }

    for (const l of this.frameListeners) l(this.frame);
  }
}

/** The site-wide singleton. Import this anywhere (DOM or 3D). */
export const progressBus = new ProgressBus();
