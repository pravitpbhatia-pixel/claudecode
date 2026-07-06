"use client";

import { useEffect, useState } from "react";
import { type Register } from "@/data/chapters";

/**
 * Tracks the color register of the section currently under the top band of the
 * viewport (Blueprint §3.3 — the two worlds never blend). Shared by the nav
 * and the index rail so both recolor together over ~0.30s (§4.7).
 */
export function useSectionRegister(): Register {
  const [reg, setReg] = useState<Register>("ink");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-register]"),
    );
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const r = e.target.getAttribute("data-section-register") as Register;
            if (r) setReg(r);
          }
        }
      },
      { rootMargin: "-72px 0px -90% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return reg;
}
