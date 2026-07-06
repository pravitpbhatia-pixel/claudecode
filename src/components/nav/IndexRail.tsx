"use client";

import { useEffect, useState } from "react";
import { fontFamily } from "@/design/tokens";
import { CHAPTERS } from "@/data/chapters";
import { useFrame } from "@/lib/scroll/useProgress";
import { useSectionRegister } from "@/lib/dom/useSectionRegister";

/**
 * The fixed left index rail (Blueprint §3.2, §9): the chapter index 0–8 as
 * manuscript margin AND progress instrument. Active chapter in the accent hue;
 * a hairline fills top→bottom with global scroll (bus-driven). Register-aware
 * so it stays legible over both ink and bond. Overlay on lg+; hidden on small.
 */
export function IndexRail() {
  const [active, setActive] = useState("ch0");
  const [fill, setFill] = useState(0);
  const reg = useSectionRegister();
  const onDark = reg === "ink";

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-chapter-id]"),
    );
    if (!sections.length) return;
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.getAttribute("data-chapter-id")!;
          ratios.set(id, e.isIntersecting ? e.intersectionRatio : 0);
        }
        let best = "ch0";
        let max = -1;
        for (const [id, r] of ratios) {
          if (r > max) {
            max = r;
            best = id;
          }
        }
        setActive(best);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-30% 0px -30% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // progress instrument — throttle to 0.5% steps so we re-render sparingly
  useFrame((f) => {
    const q = Math.round(f.progress * 200) / 200;
    setFill((prev) => (prev === q ? prev : q));
  });

  const go = (id: string) => {
    const lenis = (window as Window & { __lenis?: { scrollTo: (t: unknown, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(`#${id}`, { offset: 0 });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const idle = onDark ? "var(--color-ink-muted)" : "var(--color-bond-muted)";
  const hover = onDark ? "var(--color-ink-text)" : "var(--color-bond-text)";

  return (
    <aside
      className="fixed left-0 top-0 z-40 hidden h-screen w-52 flex-col justify-center gap-1 pl-8 lg:flex"
      style={{ borderRight: `1px solid ${onDark ? "rgba(242,239,231,0.1)" : "rgba(26,22,16,0.12)"}`, transition: "border-color var(--dur-nav) var(--ease-standard)" }}
      aria-label="Chapter index"
    >
      <span
        style={{ fontFamily: fontFamily.mono, color: idle, transition: "color var(--dur-nav) var(--ease-standard)" }}
        className="mb-4 text-[10px] uppercase tracking-[0.3em]"
      >
        Manuscript
      </span>

      <div className="relative flex flex-col gap-0.5">
        <div className="absolute -left-8 top-0 h-full w-px" style={{ background: onDark ? "rgba(242,239,231,0.12)" : "rgba(26,22,16,0.12)" }}>
          <div
            className="w-px bg-accent"
            style={{ height: `${fill * 100}%`, transition: "height var(--dur-quick) linear" }}
          />
        </div>

        {CHAPTERS.map((c) => {
          const on = c.id === active;
          return (
            <button
              key={c.id}
              onClick={() => go(c.id)}
              className="group flex items-baseline gap-3 py-1 text-left"
              title={c.job}
              style={{ color: on ? "var(--color-accent)" : idle, transition: "color var(--dur-nav) var(--ease-standard)" }}
            >
              <span style={{ fontFamily: fontFamily.mono }} className="w-4 text-[11px] tabular-nums">
                {c.index}
              </span>
              <span
                style={{ fontFamily: fontFamily.ui }}
                className="text-[13px]"
                onMouseEnter={(e) => { if (!on) e.currentTarget.style.color = hover; }}
                onMouseLeave={(e) => { if (!on) e.currentTarget.style.color = ""; }}
              >
                {c.title}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
