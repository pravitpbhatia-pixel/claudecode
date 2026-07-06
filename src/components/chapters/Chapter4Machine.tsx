import { fontFamily } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Reveal } from "@/components/editorial/Reveal";
import { Guilloche } from "@/components/graphics/Guilloche";

/**
 * CHAPTER 4 — THE MACHINE (Blueprint §2 Ch4). Editorial / bond, dense grid.
 * The five deal-lifecycle phases as UNIFORM cards (uniformity is the point —
 * this is supporting infrastructure, not spectacle). Each card carries one
 * small engraved motif; the muted looping micro-videos (§2) swap in later.
 */
const PHASES = [
  {
    k: "FIND",
    body: "Proprietary signal-scoring surfaces owners ready to transact before they are ever on the market.",
  },
  {
    k: "ENGAGE",
    body: "Every outreach AI-briefed; the first conversation is informed, not cold spam.",
  },
  {
    k: "PREPARE",
    body: "Financials auto-extracted, EBITDA normalized, a first-draft IM in days, not weeks.",
  },
  {
    k: "RUN",
    body: "50 to 200 counterparties approached simultaneously, on the same deadline. Real competitive tension.",
  },
  {
    k: "CLOSE",
    body: "Bids structured side by side; negotiation and diligence coordinated in one place.",
  },
];

export function Chapter4Machine() {
  return (
    <ChapterSection id="ch4" register="bond" className="px-6 py-32 sm:px-10 lg:py-40 lg:pl-56">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <div className="flex max-w-3xl flex-col gap-6">
          <Reveal>
            <span
              style={{ fontFamily: fontFamily.mono }}
              className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
            >
              Chapter 04 · The Machine
            </span>
          </Reveal>
          <Reveal delay={60}>
            <h2
              style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.02 }}
              className="text-[clamp(1.7rem,4.2vw,2.9rem)]"
            >
              The 20% that needs judgment is ours. The 80% that doesn&rsquo;t
              runs on software.
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-bond-muted/25 bg-bond-muted/25 sm:grid-cols-2 lg:grid-cols-5">
          {PHASES.map((p, i) => (
            <Reveal
              key={p.k}
              delay={i * 70}
              className="flex h-full flex-col justify-between gap-8 bg-bond p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ fontFamily: fontFamily.mono }}
                  className="text-[11px] text-bond-muted"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Guilloche petals={5 + i} size={30} className="text-accent/70" />
              </div>
              <div className="flex flex-col gap-3">
                <h3
                  style={{ fontFamily: fontFamily.ui, fontWeight: 700, letterSpacing: "0.04em" }}
                  className="text-[16px]"
                >
                  {p.k}
                </h3>
                <p
                  style={{ fontFamily: fontFamily.ui, lineHeight: 1.45 }}
                  className="text-[13.5px] text-bond-text/80"
                >
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </ChapterSection>
  );
}
