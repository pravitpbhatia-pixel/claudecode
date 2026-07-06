import { IndexRail } from "@/components/nav/IndexRail";
import { CinematicPlaceholder } from "@/components/chapters/CinematicPlaceholder";
import { Chapter2WhyNow } from "@/components/chapters/Chapter2WhyNow";
import { Chapter4Machine } from "@/components/chapters/Chapter4Machine";
import { Chapter5Cost } from "@/components/chapters/Chapter5Cost";
import { Chapter7Letter } from "@/components/chapters/Chapter7Letter";
import { DoorsSection } from "@/components/chapters/DoorsSection";
import { Footer } from "@/components/nav/Footer";

/**
 * THE FILM — homepage manuscript, chapters 0–8 (Blueprint §2).
 * Editorial chapters (2, 4, 5, 7) are fully built now (Step 3). Cinematic
 * chapters (0, 1, 3, 6, 8) are greybox placeholders carrying their real copy
 * and pinning on the progress bus; their 3D stages swap in at Step 4.
 * Strict register alternation (§3.8): ink · ink · bond · ink · bond · bond ·
 * ink · bond · ink-close.
 */
export default function Home() {
  return (
    <>
      <IndexRail />
      <main>
        <CinematicPlaceholder
          id="ch0"
          index={0}
          eyebrow="The Threshold"
          headline="Institutional banking for the businesses that never had it."
          sub="Siddwell is a full-service investment bank — M&A, private credit, and wealth advisory — built AI-native for the 1.9 million American companies too small for Wall Street and too valuable to be left to brokers."
          note="cinematic 3D stage · the light field · Step 4"
          vh={4}
        />
        <CinematicPlaceholder
          id="ch1"
          index={1}
          eyebrow="The Owner"
          headline="One table, one empty seat."
          sub="The middle market is served by the people who profit from its lack of options. Too small for Wall Street. Too complex for a broker. Nobody represents them."
          note="cinematic 3D stage · the table · Step 4"
          vh={4}
        />

        <Chapter2WhyNow />

        <CinematicPlaceholder
          id="ch3"
          index={3}
          eyebrow="One Engine"
          headline="One engine."
          sub="Every transaction a business will ever need — M&A, private credit, wealth. The same engine that detects a business ready to sell detects the person about to become liquid. One flywheel, not three business lines."
          note="cinematic 3D stage · the instrument · Step 4"
          vh={4}
        />

        <Chapter4Machine />
        <Chapter5Cost />

        <CinematicPlaceholder
          id="ch6"
          index={6}
          eyebrow="The Instrument"
          headline="Curious what the engine sees?"
          sub="Try it. A demonstration, not the product — the same engine runs auctions, placements, and searches. The site's highest production budget: the chapter you can put your hands on."
          note="interactive 3D instrument · Step 4 / valuation"
          vh={4}
        />

        <Chapter7Letter />
        <DoorsSection />
        <Footer />
      </main>
    </>
  );
}
