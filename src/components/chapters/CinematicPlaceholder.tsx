"use client";

import { useRef } from "react";
import { fontFamily, type ColorRegister } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Guilloche } from "@/components/graphics/Guilloche";
import { useTrack } from "@/lib/scroll/useProgress";

/**
 * Greybox stand-in for a cinematic chapter (Blueprint §10.1 step 5: greybox
 * early so the scroll rhythm is real; final 3D swaps in at Step 4). It keeps
 * the chapter's real copy and pins on the progress bus, so the manuscript
 * reads complete and the timing is already correct — only the render is TODO.
 */
export function CinematicPlaceholder({
  id,
  index,
  eyebrow,
  headline,
  sub,
  note,
  vh = 3,
}: {
  id: string;
  index: number;
  eyebrow: string;
  headline: string;
  sub?: string;
  note: string;
  vh?: number;
}) {
  const progressRef = useRef<HTMLSpanElement>(null);
  const wrapperRef = useTrack(id, vh, (p) => {
    if (progressRef.current) progressRef.current.textContent = p.toFixed(2);
  });

  return (
    <ChapterSection id={id} register={"ink" as ColorRegister}>
      <div ref={wrapperRef} style={{ height: `${(vh + 1) * 100}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {/* faint construction-line motif in the "sky" (§11.0) */}
          <Guilloche
            petals={9}
            size={520}
            className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 text-ink-muted/15"
          />

          <div className="relative flex max-w-4xl flex-col gap-6 px-6 sm:px-10 lg:pl-56">
            <div className="flex items-center gap-3">
              <span
                style={{ fontFamily: fontFamily.mono }}
                className="text-[11px] uppercase tracking-[0.3em] text-ink-muted"
              >
                Chapter {String(index).padStart(2, "0")} · {eyebrow}
              </span>
              <span className="h-px w-8 bg-accent/50" />
              <span
                ref={progressRef}
                style={{ fontFamily: fontFamily.mono }}
                className="text-[11px] text-accent tabular-nums"
              >
                0.00
              </span>
            </div>

            <h2
              style={{
                fontFamily: fontFamily.ui,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 0.92,
              }}
              className="text-[clamp(2.4rem,6.5vw,5.5rem)] text-ink-text"
            >
              {headline}
            </h2>

            {sub && (
              <p
                style={{ fontFamily: fontFamily.ui, lineHeight: 1.5 }}
                className="max-w-xl text-[clamp(0.95rem,1.6vw,1.05rem)] text-ink-text/75"
              >
                {sub}
              </p>
            )}

            <div
              style={{ fontFamily: fontFamily.mono }}
              className="mt-4 flex w-fit items-center gap-2 rounded-full border border-ink-muted/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-ink-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {note}
            </div>
          </div>
        </div>
      </div>
    </ChapterSection>
  );
}
