import type { Metadata } from "next";
import { Chapter7Letter } from "@/components/chapters/Chapter7Letter";
import { Footer } from "@/components/nav/Footer";

export const metadata: Metadata = {
  title: "The Letter — Siddwell",
  description: "We're building the bank we think has to exist.",
};

export default function LetterPage() {
  return (
    <main className="min-h-screen">
      <Chapter7Letter standalone />
      <Footer />
    </main>
  );
}
