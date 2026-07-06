"use client";

import { useRef } from "react";
import { fontFamily } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Reveal } from "@/components/editorial/Reveal";
import { useTrack } from "@/lib/scroll/useProgress";
import { clamp } from "@/lib/scroll/progress-bus";

/**
 * CHAPTER 5 — THE COST (Blueprint §2 Ch5, §3.2). Editorial / bond with ONE
 * large kinetic-typography moment (DOM only, no 3D). The lead figure is driven
 * by a short pin on the progress bus — so both numerals rise as you scroll in
 * and retrace exactly on scroll-up (§4.8). Then the widening ledger, in owner
 * denomination (§0.2). Confirmation, not argument.
 */
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

const LEDGER = [
  ["141,000", "businesses change hands every year"],
  ["~80%", "close with no advisor at all"],
  ["~$1.2T", "in annual transaction value"],
  ["$16T", "of enterprise value in range"],
];

export function Chapter5Cost() {
  const lowRef = useRef<HTMLSpanElement>(null);
  const highRef = useRef<HTMLSpanElement>(null);

  const wrapperRef = useTrack("ch5", 1.3, (p) => {
    const u = clamp(p / 0.55); // reach full by 55% of the pin, then hold
    if (lowRef.current) lowRef.current.textContent = usd(750000 * u);
    if (highRef.current) highRef.current.textContent = usd(1000000 * u);
  });

  return (
    <ChapterSection id="ch5" register="bond" className="px-6 sm:px-10 lg:pl-56">
      {/* pinned kinetic figure */}
      <div ref={wrapperRef} style={{ height: "230vh" }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-6">
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
          >
            Chapter 05 · The Cost
          </span>
          <div
            style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.92 }}
            className="text-[clamp(2.6rem,9vw,7rem)] tabular-nums"
          >
            <span ref={lowRef}>$0</span>
            <span className="text-bond-muted"> to </span>
            <span ref={highRef}>$0</span>
          </div>
          <p
            style={{ fontFamily: fontFamily.ui, lineHeight: 1.5 }}
            className="max-w-xl text-[clamp(1rem,1.8vw,1.2rem)] text-bond-text/80"
          >
            what a $5M business leaves on the table in a bilateral sale —
            proprietary deals price 15–20% below a real auction.
          </p>
        </div>
      </div>

      {/* the widening ledger */}
      <div className="mx-auto flex max-w-3xl flex-col gap-10 pb-32 lg:pb-40">
        <div className="flex flex-col overflow-hidden rounded-[4px] border border-bond-muted/25">
          {LEDGER.map(([n, label], i) => (
            <Reveal
              key={n}
              delay={i * 60}
              className="flex items-baseline justify-between gap-6 border-b border-bond-muted/15 px-5 py-4 last:border-b-0"
            >
              <span
                style={{ fontFamily: fontFamily.mono }}
                className="text-[clamp(1.2rem,3vw,1.8rem)] tabular-nums"
              >
                {n}
              </span>
              <span
                style={{ fontFamily: fontFamily.ui }}
                className="text-right text-[13px] text-bond-text/75 sm:text-[15px]"
              >
                {label}
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p
            style={{ fontFamily: fontFamily.editorial, letterSpacing: "-0.02em", lineHeight: 1.1 }}
            className="text-[clamp(1.5rem,4vw,2.4rem)]"
          >
            The most under-represented market in American finance.
          </p>
        </Reveal>
      </div>
    </ChapterSection>
  );
}
