import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fontFamily } from "@/design/tokens";
import { ChapterSection } from "./ChapterSection";
import { Reveal } from "@/components/editorial/Reveal";

/**
 * CHAPTER 8 — THE DOORS (Blueprint §2 Ch8). Transitional close (ink). Two
 * doors, not one generic form: Owners primary, Buyers & capital partners
 * secondary (the buyer-network moat). No investor CTA — the site is the pitch.
 * The table motif (shot from the owner's side) renders in Step 4.
 */
export function DoorsSection() {
  return (
    <ChapterSection id="ch8" register="ink" className="px-6 py-32 sm:px-10 lg:py-48 lg:pl-56">
      <div className="mx-auto flex max-w-5xl flex-col gap-14">
        <Reveal className="flex flex-col gap-4">
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-ink-muted"
          >
            Chapter 08 · The Doors
          </span>
          <h2
            style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.95 }}
            className="max-w-2xl text-[clamp(2rem,5.5vw,4rem)]"
          >
            The seat on your side of the table.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Door 1 — Owners (primary) */}
          <Reveal
            as="div"
            className="group flex flex-col justify-between gap-10 rounded-[5px] border border-accent/50 bg-ink-depth p-8"
          >
            <div className="flex flex-col gap-3">
              <span
                style={{ fontFamily: fontFamily.mono }}
                className="text-[11px] uppercase tracking-[0.24em] text-accent"
              >
                Owners
              </span>
              <p
                style={{ fontFamily: fontFamily.ui, lineHeight: 1.35 }}
                className="text-[clamp(1.2rem,2.6vw,1.6rem)] text-ink-text"
              >
                Thinking about selling, raising capital, or what comes after?
                Talk to us.
              </p>
            </div>
            <Link
              href="/#ch8"
              style={{ fontFamily: fontFamily.ui, fontWeight: 600 }}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] text-[color:var(--color-ink)] transition-transform group-hover:translate-x-0.5"
            >
              Talk to us <ArrowRight size={16} />
            </Link>
          </Reveal>

          {/* Door 2 — Buyers & capital partners (secondary) */}
          <Reveal
            as="div"
            delay={80}
            className="group flex flex-col justify-between gap-10 rounded-[5px] border border-ink-muted/25 p-8"
          >
            <div className="flex flex-col gap-3">
              <span
                style={{ fontFamily: fontFamily.mono }}
                className="text-[11px] uppercase tracking-[0.24em] text-ink-muted"
              >
                Buyers &amp; capital partners
              </span>
              <p
                style={{ fontFamily: fontFamily.ui, lineHeight: 1.35 }}
                className="text-[clamp(1.2rem,2.6vw,1.6rem)] text-ink-text/90"
              >
                Want access to off-market deals? Join the buyer network.
              </p>
            </div>
            <Link
              href="/#ch8"
              style={{ fontFamily: fontFamily.ui }}
              className="inline-flex w-fit items-center gap-2 text-[14px] text-ink-muted underline decoration-ink-muted/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              Join the buyer network <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        <span
          style={{ fontFamily: fontFamily.mono }}
          className="flex w-fit items-center gap-2 rounded-full border border-ink-muted/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-ink-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          the table render arrives in Step 4
        </span>
      </div>
    </ChapterSection>
  );
}
