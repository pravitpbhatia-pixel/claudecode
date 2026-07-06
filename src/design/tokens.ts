/**
 * SIDDWELL — DESIGN-TOKEN SOURCE LAYER
 * =====================================================================
 * The single source of timing, type, and color truth for the site.
 * (Blueprint §8.8, layer 4 — "consumed by BOTH DOM and 3D".)
 *
 * LAW (Blueprint §4.7, §10.3): No component invents numbers. Every size,
 * duration, easing curve, and color on the site is read from this file.
 * The DOM layer consumes it through Tailwind's @theme + CSS variables
 * (see globals.css); the Three.js layer (added in a later step) imports it
 * directly so a light dimming in 3D and a caption fading in the DOM share
 * one vocabulary.
 *
 * References below point at the exact blueprint sections each value comes
 * from, so this file can be audited against the Production Bible.
 */

/* =====================================================================
 * 1. TYPOGRAPHY  (Blueprint §3.1)
 * Two families, two jobs, never confused — plus a mono annotation voice.
 *   - UI / functional     : sharp grotesque. ALL nav, buttons, body, caps.
 *   - Editorial / ceremony : engraved Didone. ONLY chapter-opening lines.
 *   - Annotation           : mono. Ledger figures, guilloché line labels.
 * The law: ornamental type never appears in UI; UI type never opens a
 * chapter.
 *
 * Font *slots* are wired here as CSS variables (set in layout.tsx). The
 * current faces are class-accurate, freely-licensed stand-ins to be
 * swapped for the licensed originals in the font-asset step:
 *   ui        → Söhne / Neue Haas Grotesk class   (stand-in: Geist)
 *   editorial → Bodoni / Didot class              (stand-in: Bodoni Moda)
 *   mono      → IBM Plex Mono class               (stand-in: IBM Plex Mono)
 * =================================================================== */
export const fontFamily = {
  ui: 'var(--font-ui)',
  editorial: 'var(--font-editorial)',
  mono: 'var(--font-mono)',
} as const;

export type FontFamilyKey = keyof typeof fontFamily;

/**
 * The type scale. Desktop reference width ~1440 (Blueprint §3.1).
 * "Large, few jumps." Ratio display:body ≈ 10:1. Very few intermediate
 * sizes by design. `sizePx` is the 1440-desktop value; the DOM layer is
 * free to fluid-scale it down, but the ratios are law.
 */
export interface TypeStyle {
  family: FontFamilyKey;
  /** px at the ~1440 desktop reference */
  sizePx: number;
  lineHeight: number;
  /** tracking in em (letter-spacing) */
  letterSpacingEm: number;
  fontWeight: number;
  role: string;
}

export const typeScale = {
  /** Chapter titles — the monumental grotesque. §3.1: ~140px, -0.03em, 0.90 */
  display: {
    family: 'ui',
    sizePx: 140,
    lineHeight: 0.9,
    letterSpacingEm: -0.03,
    fontWeight: 800,
    role: 'Chapter title (e.g. "One engine.")',
  },
  /** Chapter-opening statement — the engraved Didone. §3.1: ~36px, -0.05em, 0.96 */
  editorialStatement: {
    family: 'editorial',
    sizePx: 36,
    lineHeight: 0.96,
    letterSpacingEm: -0.05,
    fontWeight: 500,
    role: 'Editorial opener + drop cap (one per chapter)',
  },
  /** Card / component heading. §3.1: ~22px */
  cardHeading: {
    family: 'ui',
    sizePx: 22,
    lineHeight: 1.15,
    letterSpacingEm: -0.01,
    fontWeight: 600,
    role: 'Card + section headings',
  },
  /** Body / UI. §3.1: 14–16px, line-height 1.2–1.5 */
  body: {
    family: 'ui',
    sizePx: 16,
    lineHeight: 1.5,
    letterSpacingEm: 0,
    fontWeight: 400,
    role: 'Body copy, nav, buttons',
  },
  /** Caption / small UI. Lower bound of the §3.1 body range. */
  caption: {
    family: 'ui',
    sizePx: 14,
    lineHeight: 1.3,
    letterSpacingEm: 0,
    fontWeight: 400,
    role: 'Small UI, captions beside objects',
  },
  /** Annotation — ledger figures + guilloché labels. §3.1: mono, small, sparing. */
  annotation: {
    family: 'mono',
    sizePx: 13,
    lineHeight: 1.4,
    letterSpacingEm: 0.02,
    fontWeight: 400,
    role: 'Ledger entries, data callouts, engraved captions',
  },
} as const satisfies Record<string, TypeStyle>;

export type TypeScaleKey = keyof typeof typeScale;

/* =====================================================================
 * 2. COLOR  (Blueprint §3.3)
 * Two registers, never blended; one accent. Cinematic chapters live in
 * INK; editorial chapters live in BOND. The accent (phosphor amber) is
 * interactive-only — color itself is the site's signal for "clickable."
 * Contrast is maximized precisely because imagery is allowed to be
 * low-contrast.
 * =================================================================== */

/** INK register — cinematic chapters (0/1, 3, 6, 8 close). Near-black, cold. */
export const ink = {
  /** base #0B0E12 ≈ oklch(0.17 0.01 250) */
  base: '#0B0E12',
  /** near-white type on ink */
  text: '#F2EFE7',
  /** dimmed type for atmospheric/low-contrast copy */
  textMuted: '#8A8D93',
  /** one step up from base for panels/occluded depth */
  depth: '#12161C',
} as const;

/** BOND register — editorial chapters (2, 4, 5, 7). Warm paper. */
export const bond = {
  /** base #F4F0E6 ≈ oklch(0.95 0.015 90) */
  base: '#F4F0E6',
  /** ink text on bond */
  text: '#1A1610',
  /** hairline rules, guilloché dividers, engraved captions */
  textMuted: '#6B6355',
  /** slightly deeper paper for nested cards */
  panel: '#EAE4D5',
} as const;

/**
 * ACCENT — phosphor amber. oklch(0.70 0.14 65) ≈ #C87D2E.
 * INTERACTIVE ONLY (§3.3): buttons, links, active chapter state, focus
 * rings. NEVER decorative. Drawn from terminal-phosphor + gilt-engraving
 * heritage. The Ch0 light-field points sit visibly BELOW this in
 * saturation so the pure hue stays reserved for the clickable layer.
 */
export const accent = {
  base: '#C87D2E',
  /** hover / pressed — a touch brighter, same hue */
  hot: '#D98F3E',
  oklch: 'oklch(0.70 0.14 65)',
} as const;

/** Colors explicitly forbidden anywhere on the site (§3.3). */
export const bannedColors = [
  'green (any commerce association)',
  'purple / aubergine',
  'decorative gradients',
] as const;

export const color = { ink, bond, accent } as const;
export type ColorRegister = 'ink' | 'bond';

/* =====================================================================
 * 3. MOTION  (Blueprint §4, esp. §4.7)
 * The duration/easing vocabulary, defined once, reused everywhere.
 * Two easing layers ALWAYS (§4.4): a MACRO ease for scroll→progress, and
 * per-property MICRO eases — uniform easing across properties is what
 * makes CG look cheap.
 * =================================================================== */

/** Duration bands, in milliseconds (§4.7). Canonical value + the range it lives in. */
export const duration = {
  /** hover / press. range 120–200ms, ease-out */
  quick: 160,
  /** UI reveal. range 300–450ms, ease-out-cubic */
  standard: 380,
  /** cinematic settle. range 600–900ms, custom bezier / hard decel */
  slow: 760,
  /** atmosphere / lines. range 2–3s, near-linear / slow-in-out */
  ambient: 2600,
} as const;

/**
 * Measured reference anchors (§4.7) — specific components that pin to
 * exact values rather than a band. "No component invents numbers."
 */
export const durationAnchor = {
  navColor: 300, // nav / color transitions ~0.30s
  buttonOpacity: 150, // button opacity ~0.15s
  background: 600, // broad background transitions ~0.60s
  innerTransform: 200, // inner transforms ~0.20s
  lineDrawShort: 520, // SVG line-draw, short path ~0.52s
  lineDrawLong: 3000, // SVG line-draw, long path ~3s (guilloché borders)
} as const;

export type Bezier = readonly [number, number, number, number];

const bez = (b: Bezier) => `cubic-bezier(${b[0]}, ${b[1]}, ${b[2]}, ${b[3]})`;

/**
 * The easing curves. `points` are the raw bezier tuples for the JS/3D
 * layer (GSAP, custom scrubbers); `css` is the ready-to-use string for
 * the DOM/CSS layer. One curve per motion band, mapped to §4.4 intent.
 */
export const easing = {
  /** MACRO: scroll → progress mapping. ease-out-cubic class (§4.4). */
  macro: { points: [0.33, 1, 0.68, 1] as Bezier, css: bez([0.33, 1, 0.68, 1]) },
  /** quick — hover/press, ease-out (§4.7). */
  quick: { points: [0.25, 1, 0.5, 1] as Bezier, css: bez([0.25, 1, 0.5, 1]) },
  /** standard — UI reveal, ease-out-cubic (§4.7). */
  standard: { points: [0.33, 1, 0.68, 1] as Bezier, css: bez([0.33, 1, 0.68, 1]) },
  /** slow — cinematic settle, hard deceleration (§4.5, §4.7). */
  slow: { points: [0.16, 1, 0.3, 1] as Bezier, css: bez([0.16, 1, 0.3, 1]) },
  /** ambient — atmosphere/lines, gentle slow-in-out (§4.7). */
  ambient: { points: [0.37, 0, 0.63, 1] as Bezier, css: bez([0.37, 0, 0.63, 1]) },
} as const;

export type EasingKey = keyof typeof easing;

export const motion = { duration, durationAnchor, easing } as const;

/* =====================================================================
 * 4. LAYOUT & GRID  (Blueprint §3.2)
 * The manuscript geometry the tokens are composed on. Kept minimal here;
 * component-level layout is built on top in later steps.
 * =================================================================== */
export const layout = {
  /** 12-column grid, ~equal tracks (§3.2). */
  columns: 12,
  /** Fixed left index rail — chapter index + progress instrument (§3.2). */
  railWidth: '20%',
  /** Right-aligned content column (§3.2). */
  contentWidth: '80%',
  /** Non-hero pinned stages: sticky top offset (§3.2). */
  stickyTopPx: 110,
  /** Cinematic pin depth range, in viewport-heights (§5.2). */
  pinViewportHeights: { min: 3, max: 6 },
} as const;

/* =====================================================================
 * 5. AGGREGATE EXPORT
 * A single object for ergonomic imports: `import { tokens } from '@/design/tokens'`.
 * =================================================================== */
export const tokens = {
  fontFamily,
  typeScale,
  color,
  ink,
  bond,
  accent,
  bannedColors,
  motion,
  duration,
  durationAnchor,
  easing,
  layout,
} as const;

export default tokens;
