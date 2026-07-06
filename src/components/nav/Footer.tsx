import Link from "next/link";
import { fontFamily } from "@/design/tokens";
import { SERVICES } from "@/data/chapters";

/**
 * Minimal footer (Blueprint §2 Ch8): wordmark, the two doors restated as
 * links, contact, a regulatory/legal line. No social-icon row (no channels
 * claimed), no sitemap sprawl.
 */
export function Footer() {
  return (
    <footer
      data-register="ink"
      data-section-register="ink"
      className="border-t border-ink-muted/15 px-6 py-14 sm:px-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <span
            style={{ fontFamily: fontFamily.ui, fontWeight: 800, letterSpacing: "0.02em" }}
            className="text-[15px]"
          >
            SIDDWELL
          </span>
          <nav
            style={{ fontFamily: fontFamily.ui }}
            className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-ink-muted"
          >
            <Link href="/#ch8" className="hover:text-accent">Owners</Link>
            <Link href="/#ch8" className="hover:text-accent">Buyer network</Link>
            {SERVICES.map((s) => (
              <Link key={s.href} href={s.href} className="hover:text-accent">
                {s.label}
              </Link>
            ))}
            <Link href="/letter" className="hover:text-accent">Letter</Link>
          </nav>
        </div>

        <div
          style={{ fontFamily: fontFamily.mono }}
          className="flex flex-col justify-between gap-3 border-t border-ink-muted/15 pt-6 text-[11px] text-ink-muted sm:flex-row"
        >
          <span>
            Siddwell is a full-service investment bank — M&amp;A, private
            credit, and wealth advisory.
          </span>
          <span>© {new Date().getFullYear()} Siddwell. Securities offered where registered.</span>
        </div>
      </div>
    </footer>
  );
}
