"use client";

import { useEffect, useRef, useState } from "react";

/**
 * IntersectionObserver hook — the ONLY reveal mechanism allowed, and only in
 * editorial (bond) chapters (Blueprint §5.5). Cinematic chapters bind to the
 * progress bus instead; mixing the two in one chapter is the classic drift bug.
 */
export function useInView<T extends Element = HTMLDivElement>(options?: {
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
}) {
  const { once = true, rootMargin = "0px 0px -12% 0px", threshold = 0.15 } =
    options ?? {};
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView };
}
