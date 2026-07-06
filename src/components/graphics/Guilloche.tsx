"use client";

import { useMemo } from "react";
import { useInView } from "@/lib/dom/useInView";

/**
 * GUILLOCHÉ — Siddwell's signature 2D motif (Blueprint §3.4).
 * Generated spirograph-class curves (banknote lathe-work), always hairline,
 * always drawing themselves via stroke-dashoffset, never filled. Used as
 * construction lines, certificate borders, section-divider hairlines, and the
 * loading state. Fully computational — AI-native by nature, zero assets.
 */

function rosettePath(petals: number, R: number, a: number, steps = 720) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = 50 + Math.cos(t) * R + Math.cos(petals * t) * a;
    const y = 50 + Math.sin(t) * R + Math.sin(petals * t) * a;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return d;
}

/** A rosette motif that draws itself once on enter (ambient ~3s timing). */
export function Guilloche({
  petals = 7,
  size = 120,
  className,
  strokeWidth = 0.4,
  duration = "var(--dur-line-draw-long)",
}: {
  petals?: number;
  size?: number;
  className?: string;
  strokeWidth?: number;
  duration?: string;
}) {
  const { ref, inView } = useInView<SVGSVGElement>();
  const path = useMemo(() => rosettePath(petals, 34, 11), [petals]);

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden
      fill="none"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: inView ? 0 : 1,
          transition: `stroke-dashoffset ${duration} var(--ease-ambient)`,
        }}
      />
    </svg>
  );
}

/** A horizontal guilloché hairline — the section-divider variant (§3.4c). */
export function GuillocheRule({
  className,
  amplitude = 3,
  cycles = 26,
}: {
  className?: string;
  amplitude?: number;
  cycles?: number;
}) {
  const { ref, inView } = useInView<SVGSVGElement>();
  const path = useMemo(() => {
    const steps = 480;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * 1000;
      const y =
        10 +
        Math.sin((i / steps) * Math.PI * 2 * cycles) * amplitude +
        Math.sin((i / steps) * Math.PI * 2 * cycles * 0.5) * (amplitude * 0.4);
      d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(2)} `;
    }
    return d;
  }, [amplitude, cycles]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 1000 20"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
      fill="none"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth={0.6}
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: inView ? 0 : 1,
          transition: `stroke-dashoffset var(--dur-line-draw-long) var(--ease-ambient)`,
        }}
      />
    </svg>
  );
}
