import { type ReactNode } from "react";
import { type Register } from "@/data/chapters";

/**
 * Standard chapter shell. Carries the anchor id + the data hooks the shell
 * reads: data-chapter-id (index rail active state) and data-section-register
 * (nav recolor) plus data-register (the two color worlds, §3.3).
 */
export function ChapterSection({
  id,
  register,
  children,
  className = "",
}: {
  id: string;
  register: Register;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      data-chapter-id={id}
      data-section-register={register}
      data-register={register}
      className={`relative w-full scroll-mt-0 ${className}`}
    >
      {children}
    </section>
  );
}
