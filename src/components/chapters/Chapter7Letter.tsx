import { fontFamily } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Reveal } from "@/components/editorial/Reveal";
import { Signature } from "@/components/graphics/Signature";

/**
 * CHAPTER 7 — THE LETTER (Blueprint §2 Ch7, §0.4). The quietest chapter: no
 * motion beyond reveals. Conviction, not pedigree — a first-person letter at a
 * comfortable reading measure, signed. Plainness right after the biggest
 * spectacle IS the credibility. No headshots, no team grid, no credentials.
 */
export function Chapter7Letter({ standalone = false }: { standalone?: boolean }) {
  return (
    <ChapterSection
      id="ch7"
      register="bond"
      className={`px-6 sm:px-10 ${standalone ? "py-40" : "py-32 lg:py-48 lg:pl-56"}`}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-10">
        <Reveal>
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
          >
            Chapter 07 · The Letter
          </span>
        </Reveal>

        <Reveal delay={60}>
          <h2
            style={{ fontFamily: fontFamily.editorial, letterSpacing: "-0.02em", lineHeight: 1.08 }}
            className="text-[clamp(1.8rem,4.8vw,3rem)]"
          >
            We&rsquo;re building the bank we think has to exist.
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div
            style={{ fontFamily: fontFamily.ui, lineHeight: 1.7 }}
            className="flex flex-col gap-5 text-[clamp(1rem,1.5vw,1.12rem)] text-bond-text/85"
          >
            <p>
              The traditional banking model was never going to reach these
              businesses. The economics never worked — real representation took
              eight to ten analysts a deal, and a $5M sale could never carry
              that cost. So the best banks went where the fees were, and
              everyone else was handed a broker.
            </p>
            <p>
              That constraint is gone. The work that took a team a month — the
              research, the outreach, the drafting, the normalization — is now
              largely software. What is left is the part that was always the
              point: judgment, representation, and sitting on the owner&rsquo;s
              side of the table.
            </p>
            <p>
              We are building for the decade in which every one of these
              transactions eventually runs this way. Not a smaller bank — the
              bank these businesses should have had all along.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-2 flex flex-col gap-2">
          <Signature className="h-16 w-56 text-bond-text" />
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[12px] uppercase tracking-[0.2em] text-bond-muted"
          >
            The founder, Siddwell
          </span>
        </Reveal>
      </div>
    </ChapterSection>
  );
}
