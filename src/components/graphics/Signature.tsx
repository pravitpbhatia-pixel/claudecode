"use client";

import { useInView } from "@/lib/dom/useInView";

/**
 * A drawn signature for the Letter (Blueprint §2 Ch7, §11.7): "a real
 * signature, drawn once, subtle line-draw on reveal." Hand-authored SVG path
 * — a placeholder scrawl to swap for the founder's real drawn signature later.
 * No headshots, no team grid — a signature is banking's oldest trust instrument.
 */
export function Signature({ className }: { className?: string }) {
  const { ref, inView } = useInView<SVGSVGElement>();

  const draw = {
    strokeDasharray: 1,
    strokeDashoffset: inView ? 0 : 1,
    transition: "stroke-dashoffset 1400ms var(--ease-slow)",
  } as const;

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 110"
      className={className}
      aria-label="Signature"
      role="img"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <path
        d="M14 74 C 26 28, 58 26, 50 58 C 44 84, 74 84, 86 56 C 96 34, 92 72, 112 62 C 130 53, 122 34, 138 44 C 156 55, 150 78, 172 52 C 190 31, 196 66, 214 56 C 236 44, 244 34, 268 56 C 284 71, 296 60, 306 44"
        pathLength={1}
        style={draw}
      />
      <path
        d="M40 90 C 120 82, 220 82, 296 88"
        pathLength={1}
        style={{ ...draw, transition: "stroke-dashoffset 1400ms var(--ease-slow) 500ms" }}
        strokeWidth={1}
      />
    </svg>
  );
}
