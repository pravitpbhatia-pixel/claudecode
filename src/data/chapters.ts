/**
 * SIDDWELL — the manuscript index (Blueprint §2, §3.2, §9).
 * One source for the nine homepage chapters: drives the left index rail,
 * the register of each section, and which chapters are cinematic (3D, built
 * in Step 4) versus editorial (bond, built now in Step 3).
 */

export type Register = "ink" | "bond";

export interface ChapterMeta {
  /** stable id + anchor (e.g. "ch2" -> #ch2) */
  id: string;
  /** displayed index in the rail (0–8) */
  index: number;
  /** short rail title */
  title: string;
  /** one-line narrative job (§2) — used as the rail tooltip / aria */
  job: string;
  register: Register;
  /** cinematic chapters get the 3D stage in Step 4; editorial are built now */
  cinematic: boolean;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "ch0",
    index: 0,
    title: "The Threshold",
    job: "A market in the dark.",
    register: "ink",
    cinematic: true,
  },
  {
    id: "ch1",
    index: 1,
    title: "The Owner",
    job: "One table, one empty seat.",
    register: "ink",
    cinematic: true,
  },
  {
    id: "ch2",
    index: 2,
    title: "Why Now",
    job: "The constraint just broke.",
    register: "bond",
    cinematic: false,
  },
  {
    id: "ch3",
    index: 3,
    title: "One Engine",
    job: "Every transaction a business will ever need.",
    register: "ink",
    cinematic: true,
  },
  {
    id: "ch4",
    index: 4,
    title: "The Machine",
    job: "The 20% that needs judgment is ours.",
    register: "bond",
    cinematic: false,
  },
  {
    id: "ch5",
    index: 5,
    title: "The Cost",
    job: "What going alone costs.",
    register: "bond",
    cinematic: false,
  },
  {
    id: "ch6",
    index: 6,
    title: "The Instrument",
    job: "Curious what the engine sees? Try it.",
    register: "ink",
    cinematic: true,
  },
  {
    id: "ch7",
    index: 7,
    title: "The Letter",
    job: "The bank we think has to exist.",
    register: "bond",
    cinematic: false,
  },
  {
    id: "ch8",
    index: 8,
    title: "The Doors",
    job: "Two doors, not one generic form.",
    register: "ink",
    cinematic: true,
  },
];

/** Utility nav destinations (§9). */
export const SERVICES = [
  { href: "/ma", label: "M&A" },
  { href: "/credit", label: "Private Credit" },
  { href: "/wealth", label: "Wealth Advisory" },
] as const;
