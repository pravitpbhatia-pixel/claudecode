"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, MoveVertical } from "lucide-react";
import { fontFamily } from "@/design/tokens";
import { useTrack, useFrame } from "@/lib/scroll/useProgress";
import { progressBus } from "@/lib/scroll/progress-bus";

/* =====================================================================
 * STEP 2 — GREYBOX SCROLL HARNESS (Blueprint §10.1, §10.3)
 * Proves the mechanical layer BEFORE any 3D or art exists:
 *   · Lenis smooths scroll into one virtual position (§4.1)
 *   · every pinned chapter reads ONE normalized progress 0..1 (§5.1)
 *   · the mapping is a pure function of scroll -> perfectly reversible (§4.8)
 *   · pinned stages and normal editorial flow coexist (§3.8, §5.2)
 * No React re-render per frame — everything below mutates refs imperatively.
 * =================================================================== */

const QUARTERS = ["Q1 ESTABLISH", "Q2 ACCELERATE", "Q3 SUSTAIN", "Q4 RELEASE"];

function GreyboxStage({
  id,
  title,
  vh,
}: {
  id: string;
  title: string;
  vh: number;
}) {
  const numberRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const quarterRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Register this chapter's timeline; update the DOM imperatively on change.
  const wrapperRef = useTrack(id, vh, (p) => {
    if (numberRef.current) numberRef.current.textContent = p.toFixed(3);
    if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;

    // Deterministic object track: translate across + rotate + settle scale.
    if (objectRef.current) {
      const x = (p - 0.5) * 120; // -60% .. +60%
      const rot = p * 180;
      const scale = 0.85 + Math.sin(p * Math.PI) * 0.25; // swells mid-timeline
      objectRef.current.style.transform = `translateX(${x}%) rotate(${rot}deg) scale(${scale})`;
    }
    // Parallax band moves slower than the object (depth cue, §3.7).
    if (parallaxRef.current) {
      parallaxRef.current.style.transform = `translateX(${(p - 0.5) * 40}%)`;
    }
    // Quartered timeline: highlight the active quarter in accent (§5.3).
    const active = Math.min(3, Math.floor(p * 4));
    quarterRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.color = i === active ? "var(--color-accent)" : "var(--color-ink-muted)";
      el.style.opacity = i <= active ? "1" : "0.4";
    });
  });

  return (
    <div ref={wrapperRef} style={{ height: `${(vh + 1) * 100}vh` }}>
      {/* the pinned stage — one screen tall, held while the wrapper scrolls */}
      <div
        data-register="ink"
        className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden border-y border-ink-muted/20 px-6 py-10 sm:px-12"
      >
        {/* header row */}
        <div className="flex items-center justify-between">
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-ink-muted"
          >
            {id} · greybox · pin {vh}vh
          </span>
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-ink-muted"
          >
            progress
          </span>
        </div>

        {/* the moving object + parallax band */}
        <div className="relative flex flex-1 items-center justify-center">
          <div
            ref={parallaxRef}
            className="absolute h-px w-2/3 bg-ink-muted/25"
            style={{ willChange: "transform" }}
          />
          <div
            ref={objectRef}
            className="grid h-28 w-28 place-items-center rounded-[4px] border border-accent/60 bg-ink-depth"
            style={{ willChange: "transform" }}
          >
            <MoveVertical size={20} className="text-accent" strokeWidth={1.5} />
          </div>
        </div>

        {/* readout: big number + bar + quartered timeline */}
        <div className="flex flex-col gap-5">
          <div className="flex items-end justify-between">
            <h2
              style={{
                fontFamily: fontFamily.ui,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 0.9,
              }}
              className="text-[clamp(2rem,5vw,4rem)]"
            >
              {title}
            </h2>
            <div
              ref={numberRef}
              style={{ fontFamily: fontFamily.mono }}
              className="text-[clamp(1.5rem,4vw,3rem)] text-accent tabular-nums"
            >
              0.000
            </div>
          </div>

          <div className="h-[3px] w-full overflow-hidden rounded-full bg-ink-depth">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-accent"
              style={{ transform: "scaleX(0)", willChange: "transform" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {QUARTERS.map((q, i) => (
              <div
                key={q}
                ref={(el) => {
                  quarterRefs.current[i] = el;
                }}
                style={{ fontFamily: fontFamily.mono, color: "var(--color-ink-muted)", opacity: 0.4 }}
                className="text-[10px] uppercase tracking-[0.18em]"
              >
                {q}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Fixed HUD reading the bus every frame — proof the whole site shares one value. */
function HUD() {
  const globalRef = useRef<HTMLSpanElement>(null);
  const dirRef = useRef<HTMLSpanElement>(null);
  const ch0Ref = useRef<HTMLSpanElement>(null);
  const ch1Ref = useRef<HTMLSpanElement>(null);

  useFrame((f) => {
    if (globalRef.current) globalRef.current.textContent = (f.progress * 100).toFixed(1) + "%";
    if (dirRef.current)
      dirRef.current.textContent = f.direction > 0 ? "↓ down" : f.direction < 0 ? "↑ up" : "· rest";
    if (ch0Ref.current) ch0Ref.current.textContent = progressBus.getTrackProgress("ch-a").toFixed(3);
    if (ch1Ref.current) ch1Ref.current.textContent = progressBus.getTrackProgress("ch-b").toFixed(3);
  });

  return (
    <div
      data-register="ink"
      style={{ fontFamily: fontFamily.mono }}
      className="fixed bottom-4 left-4 z-50 flex flex-col gap-1 rounded-[4px] border border-ink-muted/25 bg-ink/80 px-4 py-3 text-[11px] backdrop-blur"
    >
      <div className="mb-1 uppercase tracking-[0.24em] text-ink-muted">progress bus</div>
      <div className="flex justify-between gap-6">
        <span className="text-ink-muted">global</span>
        <span ref={globalRef} className="text-accent tabular-nums">0.0%</span>
      </div>
      <div className="flex justify-between gap-6">
        <span className="text-ink-muted">dir</span>
        <span ref={dirRef} className="text-ink-text">· rest</span>
      </div>
      <div className="flex justify-between gap-6">
        <span className="text-ink-muted">ch-a</span>
        <span ref={ch0Ref} className="text-ink-text tabular-nums">0.000</span>
      </div>
      <div className="flex justify-between gap-6">
        <span className="text-ink-muted">ch-b</span>
        <span ref={ch1Ref} className="text-ink-text tabular-nums">0.000</span>
      </div>
    </div>
  );
}

export default function Greybox() {
  // Debug: /greybox?scroll=0.5 jumps to a fraction (feeds the virtual value).
  useEffect(() => {
    const frac = parseFloat(new URLSearchParams(window.location.search).get("scroll") ?? "");
    if (Number.isNaN(frac)) return;
    const id = window.setTimeout(() => {
      progressBus.measure();
      const y = frac * (document.documentElement.scrollHeight - window.innerHeight);
      const l = (window as Window & { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
      if (l) l.scrollTo(y, { immediate: true });
      else window.scrollTo(0, y);
    }, 250);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <main data-register="ink" className="min-h-screen">
      <HUD />

      {/* intro (normal flow) */}
      <section className="flex min-h-screen flex-col justify-center gap-6 px-6 py-20 sm:px-12">
        <span
          style={{ fontFamily: fontFamily.mono }}
          className="text-[11px] uppercase tracking-[0.3em] text-ink-muted"
        >
          Siddwell · Step 2 · Smooth scroll + progress bus
        </span>
        <h1
          style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}
          className="max-w-3xl text-[clamp(2.5rem,7vw,5rem)]"
        >
          The mechanical layer.
        </h1>
        <p
          style={{ fontFamily: fontFamily.editorial, lineHeight: 1.2 }}
          className="max-w-xl text-[clamp(1.1rem,2.4vw,1.6rem)] text-ink-text/85"
        >
          Two greybox chapters pin and run on one smoothed progress value.
          Scroll down and back up — the numbers retrace exactly. That
          reversibility is the whole foundation the 3D stage will bind to.
        </p>
        <div className="mt-4 flex items-center gap-3 text-ink-muted">
          <ArrowDown size={16} className="text-accent" />
          <span style={{ fontFamily: fontFamily.mono }} className="text-[12px]">
            scroll · watch the bus (bottom-left)
          </span>
        </div>
      </section>

      <GreyboxStage id="ch-a" title="Chapter A" vh={4} />

      {/* editorial rest (bond register, normal flow) — §3.8 rhythm */}
      <section
        data-register="bond"
        className="flex min-h-screen flex-col justify-center gap-4 px-6 py-24 sm:px-12"
      >
        <span
          style={{ fontFamily: fontFamily.mono }}
          className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
        >
          editorial rest · normal flow · bond register
        </span>
        <p
          style={{ fontFamily: fontFamily.editorial, lineHeight: 1.25 }}
          className="max-w-2xl text-[clamp(1.4rem,3.2vw,2.4rem)]"
        >
          Between two pinned cinematic stages, the page breathes in the bond
          register — proof the two worlds and the pin/flow switch coexist under
          the same scroll engine.
        </p>
      </section>

      <GreyboxStage id="ch-b" title="Chapter B" vh={5} />

      {/* outro */}
      <section className="flex min-h-screen flex-col justify-center gap-4 px-6 py-20 sm:px-12">
        <span
          style={{ fontFamily: fontFamily.mono }}
          className="text-[11px] uppercase tracking-[0.3em] text-accent"
        >
          mechanical layer verified
        </span>
        <p style={{ fontFamily: fontFamily.ui }} className="max-w-xl text-[16px] text-ink-muted">
          Next: the single WebGL canvas + scene manager (§8.2, §8.3) — the 3D
          stage that subscribes to this exact bus. That is the first step that
          will need real assets.
        </p>
      </section>
    </main>
  );
}
