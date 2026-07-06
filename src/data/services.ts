/**
 * Satellite service briefs (Blueprint §2 Ch3, §9). Three faces of one engine —
 * they share ONE template, and the templates being identical IS the message.
 * Every figure is owner-denominated (§0.2).
 */
export interface Service {
  slug: string;
  name: string;
  /** the engraved statement (Didone) */
  statement: string;
  whoFor: string;
  steps: { k: string; body: string }[];
  figure: { value: string; label: string };
}

export const SERVICE_DATA: Record<string, Service> = {
  ma: {
    slug: "ma",
    name: "M&A",
    statement: "We represent sellers and run real auctions.",
    whoFor:
      "Owners considering a sale, typically $2M–$50M in enterprise value, who deserve a competitive process rather than a single bilateral offer.",
    steps: [
      { k: "SIGNAL", body: "Proprietary scoring frames the right moment and the right buyer universe." },
      { k: "PREPARE", body: "Financials normalized, EBITDA adjusted, a first-draft IM in days." },
      { k: "RUN", body: "50 to 200 qualified buyers approached at once, on one deadline." },
      { k: "CLOSE", body: "Bids structured side by side; you choose on full information." },
    ],
    figure: { value: "15–20%", label: "captured in a real auction that bilateral deals leave behind" },
  },
  credit: {
    slug: "credit",
    name: "Private Credit & Debt",
    statement: "A competitive process against the right lenders — not the first term sheet you're handed.",
    whoFor:
      "Owners raising growth capital, financing an acquisition, or refinancing existing debt on better terms.",
    steps: [
      { k: "MAP", body: "The lenders who actually fund your profile, not just the nearest relationship." },
      { k: "PLACE", body: "A competitive placement run to a deadline, so terms are earned." },
      { k: "STRUCTURE", body: "Rate, covenants, and flexibility compared side by side." },
      { k: "CLOSE", body: "Diligence coordinated in one place through funding." },
    ],
    figure: { value: "dozens", label: "of lenders in competition, versus the one you happened to bank with" },
  },
  wealth: {
    slug: "wealth",
    name: "Wealth Advisory",
    statement: "When an owner exits, a genuine search for the right manager — not a referral kickback.",
    whoFor:
      "Owners approaching or just past a liquidity event, who need the proceeds managed on their terms.",
    steps: [
      { k: "MANDATE", body: "Define the objective before anyone is introduced." },
      { k: "SEARCH", body: "An open search across managers, run on the merits." },
      { k: "COMPARE", body: "Fees, mandate fit, and track record laid out plainly." },
      { k: "OVERSEE", body: "Ongoing, independent oversight — not a one-time handoff." },
    ],
    figure: { value: "0", label: "referral kickbacks — the search answers to you, not the manager" },
  },
};
