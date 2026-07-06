"use client";

import { type ElementType, type ReactNode } from "react";
import { useInView } from "@/lib/dom/useInView";

/**
 * Editorial reveal (Blueprint §5.5, §4.7 "standard" 300–450ms ease-out-cubic).
 * Opacity + short translate on enter. Reduced-motion zeroes the transition via
 * the global guard, so the content simply appears — content-complete either way.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  y = 16,
  className,
}: {
  children: ReactNode;
  as?: ElementType;
  /** ms of stagger */
  delay?: number;
  /** starting translateY in px */
  y?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity var(--dur-standard) var(--ease-standard) ${delay}ms, transform var(--dur-standard) var(--ease-standard) ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
