import { fontFamily } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Reveal } from "@/components/editorial/Reveal";
import { GuillocheRule } from "@/components/graphics/Guilloche";

/**
 * CHAPTER 2 — WHY NOW (Blueprint §2 Ch2). Editorial / bond. The intellectual
 * heart: a beautifully set essay with ONE engraved-initial drop cap (the
 * chapter's single ornamental moment) and one austere mono ledger figure.
 */
export function Chapter2WhyNow() {
  return (
    <ChapterSection id="ch2" register="bond" className="px-6 py-32 sm:px-10 lg:py-40 lg:pl-56">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <Reveal>
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
          >
            Chapter 02 · Why Now
          </span>
        </Reveal>

        {/* opening statement — Didone, with the drop cap */}
        <Reveal delay={60}>
          <p
            style={{ fontFamily: fontFamily.editorial, letterSpacing: "-0.02em", lineHeight: 1.08 }}
            className="text-[clamp(1.7rem,4.5vw,2.8rem)]"
          >
            <span
              style={{ fontFamily: fontFamily.editorial, lineHeight: 0.8 }}
              className="float-left mr-3 mt-1 text-[clamp(4rem,11vw,6.5rem)] text-accent"
            >
              F
            </span>
            or 100 years this was an economics problem. It just stopped being
            one.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div
            style={{ fontFamily: fontFamily.ui, lineHeight: 1.6 }}
            className="flex flex-col gap-5 text-[clamp(1rem,1.6vw,1.15rem)] text-bond-text/85"
          >
            <p>
              Representing these businesses properly — a fifty-buyer auction, a
              competitive debt placement, a real wealth search — took eight to
              ten analysts per deal. Deal sizes could not carry that headcount,
              so real banking never reached them.
            </p>
            <p>
              AI collapsed that cost. The database-building, the outreach, the
              IM drafting, the financial normalization, the data-room
              management — the 80% that was pure information processing — now
              runs on software. Meanwhile demand peaked: a generational wave of
              retiring owners, record private-equity and search-fund dry
              powder, private credit expanding.
            </p>
          </div>
        </Reveal>

        {/* the austere ledger figure — mono, a ledger entry, not an infographic */}
        <Reveal delay={80}>
          <div
            style={{ fontFamily: fontFamily.mono }}
            className="my-4 grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-bond-muted/30 sm:grid-cols-2"
          >
            <div className="flex flex-col gap-1 bg-bond-panel/60 p-5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-bond-muted">
                the old way
              </span>
              <span className="text-[clamp(1.1rem,2.5vw,1.5rem)]">
                10 analysts
              </span>
              <span className="text-[13px] text-bond-muted">3–4 weeks / deal</span>
            </div>
            <div className="flex flex-col gap-1 bg-bond-panel/60 p-5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-accent">
                now
              </span>
              <span className="text-[clamp(1.1rem,2.5vw,1.5rem)]">
                1 banker + software
              </span>
              <span className="text-[13px] text-bond-muted">3–4 days / deal</span>
            </div>
          </div>
        </Reveal>

        <GuillocheRule className="h-5 w-full text-bond-muted/50" />

        <Reveal delay={40}>
          <p
            style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05 }}
            className="text-[clamp(1.8rem,5vw,3.2rem)]"
          >
            Peak demand meets collapsed cost. That&rsquo;s the window.
          </p>
        </Reveal>
      </div>
    </ChapterSection>
  );
}
