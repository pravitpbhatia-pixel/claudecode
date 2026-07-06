import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { fontFamily } from "@/design/tokens";
import { type Service } from "@/data/services";
import { Reveal } from "@/components/editorial/Reveal";
import { GuillocheRule } from "@/components/graphics/Guilloche";
import { Footer } from "@/components/nav/Footer";

/**
 * The shared satellite template (Blueprint §9): editorial one-pager, bond
 * register — statement, who it's for, how a deal runs, one restrained figure.
 * All three services render through THIS; identical templates are the message.
 */
export function ServiceBrief({ service }: { service: Service }) {
  return (
    <main data-register="bond" data-section-register="bond" className="min-h-screen">
      <div className="mx-auto flex max-w-3xl flex-col gap-14 px-6 pb-24 pt-32 sm:px-10 lg:pt-40">
        <Reveal className="flex flex-col gap-6">
          <Link
            href="/#ch3"
            style={{ fontFamily: fontFamily.mono }}
            className="flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-bond-muted hover:text-accent"
          >
            <ArrowLeft size={13} /> One engine
          </Link>
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.3em] text-bond-muted"
          >
            {service.name}
          </span>
          <h1
            style={{ fontFamily: fontFamily.editorial, letterSpacing: "-0.02em", lineHeight: 1.08 }}
            className="text-[clamp(1.9rem,5vw,3.2rem)]"
          >
            {service.statement}
          </h1>
        </Reveal>

        <GuillocheRule className="h-4 w-full text-bond-muted/50" />

        <Reveal className="flex flex-col gap-3">
          <span style={{ fontFamily: fontFamily.mono }} className="text-[11px] uppercase tracking-[0.2em] text-bond-muted">
            Who it&rsquo;s for
          </span>
          <p style={{ fontFamily: fontFamily.ui, lineHeight: 1.6 }} className="text-[clamp(1rem,1.6vw,1.15rem)] text-bond-text/85">
            {service.whoFor}
          </p>
        </Reveal>

        <div className="flex flex-col gap-5">
          <Reveal>
            <span style={{ fontFamily: fontFamily.mono }} className="text-[11px] uppercase tracking-[0.2em] text-bond-muted">
              How a deal runs
            </span>
          </Reveal>
          <div className="flex flex-col overflow-hidden rounded-[4px] border border-bond-muted/25">
            {service.steps.map((s, i) => (
              <Reveal
                key={s.k}
                delay={i * 60}
                className="flex flex-col gap-1 border-b border-bond-muted/15 px-5 py-4 last:border-b-0 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span
                  style={{ fontFamily: fontFamily.mono, fontWeight: 500 }}
                  className="w-28 shrink-0 text-[13px] tracking-[0.08em] text-accent"
                >
                  {String(i + 1).padStart(2, "0")} {s.k}
                </span>
                <span style={{ fontFamily: fontFamily.ui, lineHeight: 1.5 }} className="text-[14.5px] text-bond-text/85">
                  {s.body}
                </span>
              </Reveal>
            ))}
          </div>
        </div>

        {/* one restrained figure */}
        <Reveal className="flex flex-col gap-2 border-t border-bond-muted/25 pt-8">
          <span style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.95 }} className="text-[clamp(3rem,10vw,6rem)]">
            {service.figure.value}
          </span>
          <span style={{ fontFamily: fontFamily.ui }} className="max-w-md text-[14px] text-bond-text/70">
            {service.figure.label}
          </span>
        </Reveal>

        <Reveal>
          <Link
            href="/#ch8"
            style={{ fontFamily: fontFamily.ui, fontWeight: 600 }}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[14px] text-[color:var(--color-ink)]"
          >
            Talk to us
          </Link>
        </Reveal>
      </div>
      <Footer />
    </main>
  );
}
