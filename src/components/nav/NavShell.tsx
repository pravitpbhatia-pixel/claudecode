"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { fontFamily } from "@/design/tokens";
import { SERVICES } from "@/data/chapters";
import { useSectionRegister } from "@/lib/dom/useSectionRegister";

/**
 * Sitewide utility nav (Blueprint §9). Minimal, top-right, no mega-menu.
 * Register-aware: it tracks whichever section sits under it and recolors over
 * ~0.30s (the measured nav/color anchor, §4.7) so it stays legible on both ink
 * and bond. The "Talk to us" primary carries the accent — the only always-amber
 * element (§3.3, §6 two-tier buttons).
 */
export function NavShell() {
  const reg = useSectionRegister();
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);

  const onDark = reg === "ink";
  const fg = onDark ? "var(--color-ink-text)" : "var(--color-bond-text)";
  const muted = onDark ? "var(--color-ink-muted)" : "var(--color-bond-muted)";

  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 sm:px-8"
      style={{ color: fg, transition: "color var(--dur-nav) var(--ease-standard)" }}
    >
      <Link
        href="/"
        style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "0.02em" }}
        className="text-[15px]"
      >
        SIDDWELL
      </Link>

      <nav
        style={{ fontFamily: fontFamily.ui }}
        className="flex items-center gap-5 text-[13px] sm:gap-7"
      >
        <div
          className="relative hidden sm:block"
          onMouseEnter={openServices}
          onMouseLeave={scheduleClose}
        >
          <button
            className="flex items-center gap-1"
            style={{ color: muted, transition: "color var(--dur-quick) var(--ease-quick)" }}
            onFocus={openServices}
            aria-expanded={servicesOpen}
          >
            Services
            <ChevronDown size={13} strokeWidth={1.5} />
          </button>
          {servicesOpen && (
            <div
              data-register={reg}
              className="absolute right-0 top-full mt-2 flex min-w-44 flex-col gap-1 rounded-[4px] border p-2"
              style={{
                borderColor: muted,
                background: onDark ? "var(--color-ink-depth)" : "var(--color-bond-panel)",
              }}
            >
              {SERVICES.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="rounded-[3px] px-3 py-2 hover:text-[color:var(--color-accent)]"
                  style={{ transition: "color var(--dur-quick) var(--ease-quick)" }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link href="/letter" className="hover:text-[color:var(--color-accent)]" style={{ color: muted, transition: "color var(--dur-quick) var(--ease-quick)" }}>
          Letter
        </Link>

        <Link
          href="/#ch8"
          className="rounded-full px-4 py-2 text-[color:var(--color-ink)]"
          style={{
            fontWeight: 600,
            background: "var(--color-accent)",
            transition: "background var(--dur-quick) var(--ease-quick), transform var(--dur-quick) var(--ease-quick)",
          }}
        >
          Talk to us
        </Link>
      </nav>
    </header>
  );
}
