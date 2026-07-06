import { Layers, Type, Palette, Timer } from "lucide-react";
import {
  typeScale,
  fontFamily,
  ink,
  bond,
  accent,
  bannedColors,
  duration,
  durationAnchor,
  easing,
  type TypeScaleKey,
} from "@/design/tokens";

/* Step 1 specimen sheet — a living proof that the Design-Token Source
 * layer (src/design/tokens.ts) is wired into the DOM. This is NOT a
 * chapter of the site; it is the architect's bench check. */

const SAMPLE: Record<TypeScaleKey, string> = {
  display: "One engine.",
  editorialStatement:
    "For 100 years this was an economics problem. It just stopped being one.",
  cardHeading: "We represent sellers and run real auctions.",
  body: "Too small for Wall Street. Too complex for a broker. Too valuable to go alone.",
  caption: "Nobody represents them.",
  annotation: "10 analysts · 3–4 wks   →   1 banker + software · 3–4 days",
};

function Rule() {
  return <div className="h-px w-full bg-ink-muted/25" />;
}

function SectionLabel({
  icon: Icon,
  index,
  children,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 text-ink-muted">
      <Icon size={15} strokeWidth={1.5} />
      <span
        style={{ fontFamily: fontFamily.mono }}
        className="text-[11px] uppercase tracking-[0.28em]"
      >
        {index} · {children}
      </span>
    </div>
  );
}

function Swatch({
  name,
  value,
  onDark,
}: {
  name: string;
  value: string;
  onDark: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-16 w-full rounded-[3px] border border-ink-muted/20"
        style={{ background: value }}
      />
      <div className="flex flex-col">
        <span style={{ fontFamily: fontFamily.ui }} className="text-[13px]">
          {name}
        </span>
        <span
          style={{
            fontFamily: fontFamily.mono,
            color: onDark ? ink.textMuted : bond.textMuted,
          }}
          className="text-[11px] uppercase tracking-wider"
        >
          {value}
        </span>
      </div>
    </div>
  );
}

export default function TokenSpecimen() {
  return (
    <main data-register="ink" className="min-h-screen px-6 py-16 sm:px-12 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-20">
        {/* Masthead */}
        <header className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <Layers size={18} strokeWidth={1.5} className="text-accent" />
            <span
              style={{ fontFamily: fontFamily.mono }}
              className="text-[11px] uppercase tracking-[0.32em] text-ink-muted"
            >
              Siddwell · Step 1 · Architecture
            </span>
          </div>
          <h1
            style={{
              fontFamily: fontFamily.ui,
              letterSpacing: "-0.03em",
              lineHeight: 0.92,
              fontWeight: 800,
            }}
            className="text-[clamp(2.5rem,7vw,5.5rem)]"
          >
            Design-Token
            <br />
            Source Layer.
          </h1>
          <p
            style={{ fontFamily: fontFamily.editorial, lineHeight: 1.15 }}
            className="max-w-xl text-[clamp(1.1rem,2.4vw,1.6rem)] text-ink-text/85"
          >
            The single source of type, color, and motion truth — consumed by
            both the DOM and, in a later step, the 3D stage.
          </p>
        </header>

        {/* TYPE SCALE */}
        <section className="flex flex-col gap-8">
          <SectionLabel icon={Type} index="§3.1">
            Type scale
          </SectionLabel>
          <Rule />
          <div className="flex flex-col gap-10">
            {(Object.keys(typeScale) as TypeScaleKey[]).map((key) => {
              const t = typeScale[key];
              return (
                <div
                  key={key}
                  className="grid grid-cols-1 gap-4 md:grid-cols-[180px_1fr] md:items-baseline"
                >
                  <div
                    style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                    className="text-[11px] leading-relaxed"
                  >
                    <div className="text-ink-text">{key}</div>
                    <div>
                      {t.sizePx}px · {t.fontWeight}
                    </div>
                    <div>
                      lh {t.lineHeight} · ls {t.letterSpacingEm}em
                    </div>
                    <div className="text-accent">{t.family}</div>
                  </div>
                  <div
                    style={{
                      fontFamily: fontFamily[t.family],
                      fontWeight: t.fontWeight,
                      lineHeight: t.lineHeight,
                      letterSpacing: `${t.letterSpacingEm}em`,
                      fontSize: `clamp(${Math.max(t.sizePx * 0.34, 13)}px, ${(
                        t.sizePx / 14
                      ).toFixed(2)}vw, ${t.sizePx}px)`,
                    }}
                    className="text-ink-text"
                  >
                    {SAMPLE[key]}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* COLOR REGISTERS */}
        <section className="flex flex-col gap-8">
          <SectionLabel icon={Palette} index="§3.3">
            Color registers · Ink · Bond · Accent
          </SectionLabel>
          <Rule />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Ink */}
            <div
              data-register="ink"
              className="rounded-[4px] border border-ink-muted/20 p-6"
            >
              <p
                style={{ fontFamily: fontFamily.mono }}
                className="mb-5 text-[11px] uppercase tracking-[0.28em] text-ink-muted"
              >
                Ink · cinematic
              </p>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                <Swatch name="base" value={ink.base} onDark />
                <Swatch name="text" value={ink.text} onDark />
                <Swatch name="muted" value={ink.textMuted} onDark />
                <Swatch name="depth" value={ink.depth} onDark />
              </div>
            </div>

            {/* Bond */}
            <div
              data-register="bond"
              className="rounded-[4px] border border-bond-muted/25 p-6"
            >
              <p
                style={{ fontFamily: fontFamily.mono }}
                className="mb-5 text-[11px] uppercase tracking-[0.28em] text-bond-muted"
              >
                Bond · editorial
              </p>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                <Swatch name="base" value={bond.base} onDark={false} />
                <Swatch name="text" value={bond.text} onDark={false} />
                <Swatch name="muted" value={bond.textMuted} onDark={false} />
                <Swatch name="panel" value={bond.panel} onDark={false} />
              </div>
            </div>
          </div>

          {/* Accent + banned */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1fr]">
            <div className="flex items-center gap-4">
              <div
                className="h-14 w-14 rounded-full"
                style={{ background: accent.base }}
              />
              <div className="flex flex-col">
                <span style={{ fontFamily: fontFamily.ui }} className="text-[15px]">
                  Accent · phosphor amber
                </span>
                <span
                  style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                  className="text-[11px] uppercase tracking-wider"
                >
                  {accent.base} · {accent.oklch} · interactive only
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <span
                style={{ fontFamily: fontFamily.mono }}
                className="text-[11px] uppercase tracking-[0.24em] text-ink-muted"
              >
                Banned
              </span>
              <span
                style={{ fontFamily: fontFamily.ui }}
                className="text-[13px] text-ink-muted"
              >
                {bannedColors.join("  ·  ")}
              </span>
            </div>
          </div>
        </section>

        {/* MOTION VOCABULARY */}
        <section className="flex flex-col gap-8">
          <SectionLabel icon={Timer} index="§4.7">
            Motion · duration + easing vocabulary
          </SectionLabel>
          <Rule />

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            {/* Durations */}
            <div className="flex flex-col gap-4">
              {[
                ["quick", duration.quick, "hover / press"],
                ["standard", duration.standard, "UI reveal"],
                ["slow", duration.slow, "cinematic settle"],
                ["ambient", duration.ambient, "atmosphere / lines"],
              ].map(([name, ms, use]) => (
                <div
                  key={name as string}
                  className="flex items-baseline justify-between border-b border-ink-muted/15 pb-2"
                >
                  <span style={{ fontFamily: fontFamily.ui }} className="text-[15px]">
                    {name}
                  </span>
                  <span
                    style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                    className="text-[12px]"
                  >
                    {ms}ms · {use}
                  </span>
                </div>
              ))}
              <div className="mt-2 flex flex-col gap-1">
                <span
                  style={{ fontFamily: fontFamily.mono }}
                  className="text-[10px] uppercase tracking-[0.24em] text-ink-muted"
                >
                  Measured anchors
                </span>
                <span
                  style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                  className="text-[11px] leading-relaxed"
                >
                  nav {durationAnchor.navColor} · btn {durationAnchor.buttonOpacity} ·
                  bg {durationAnchor.background} · xform {durationAnchor.innerTransform} ·
                  draw {durationAnchor.lineDrawShort}/{durationAnchor.lineDrawLong}
                </span>
              </div>
            </div>

            {/* Easings — live demo: hover a row to see its curve run */}
            <div className="flex flex-col gap-4">
              {(Object.keys(easing) as (keyof typeof easing)[]).map((name) => (
                <div key={name} className="group flex flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <span style={{ fontFamily: fontFamily.ui }} className="text-[15px]">
                      {name}
                    </span>
                    <span
                      style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                      className="text-[11px]"
                    >
                      {easing[name].points.join(", ")}
                    </span>
                  </div>
                  <div className="relative h-[6px] w-full overflow-hidden rounded-full bg-ink-depth">
                    <div
                      className="absolute left-0 top-0 h-full w-8 rounded-full bg-accent group-hover:left-[calc(100%-2rem)]"
                      style={{
                        transitionProperty: "left",
                        transitionDuration: "var(--dur-slow)",
                        transitionTimingFunction: easing[name].css,
                      }}
                    />
                  </div>
                </div>
              ))}
              <span
                style={{ fontFamily: fontFamily.mono, color: ink.textMuted }}
                className="text-[11px]"
              >
                hover a track to run its curve
              </span>
            </div>
          </div>
        </section>

        {/* Handoff */}
        <footer className="flex flex-col gap-2 border-t border-ink-muted/20 pt-8">
          <span
            style={{ fontFamily: fontFamily.mono }}
            className="text-[11px] uppercase tracking-[0.28em] text-accent"
          >
            Architecture ready
          </span>
          <a
            href="/greybox"
            style={{ fontFamily: fontFamily.ui }}
            className="w-fit text-[14px] text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
          >
            Step 2 — Smooth Scroll (Lenis) + progress bus → open the greybox harness
          </a>
        </footer>
      </div>
    </main>
  );
}
