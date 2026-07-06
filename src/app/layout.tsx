import type { Metadata } from "next";
import { Geist, Bodoni_Moda, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/lib/scroll/LenisProvider";
import { NavShell } from "@/components/nav/NavShell";

/**
 * Font slots (Blueprint §3.1). These are class-accurate, freely-licensed
 * stand-ins wired to the token variables; swap for the licensed originals
 * (Söhne / a true Didone) in the font-asset step without touching any
 * component — only the `variable` names below are load-bearing.
 *   ui        → grotesque (Söhne / Neue Haas class)   · Geist
 *   editorial → engraved Didone (Bodoni / Didot class) · Bodoni Moda
 *   mono      → annotation (IBM Plex Mono class)        · IBM Plex Mono
 */
const fontUI = Geist({
  variable: "--font-ui-src",
  subsets: ["latin"],
});

const fontEditorial = Bodoni_Moda({
  variable: "--font-editorial-src",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const fontMono = IBM_Plex_Mono({
  variable: "--font-mono-src",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Siddwell — Institutional banking for the businesses that never had it.",
  description:
    "Siddwell is a full-service investment bank — M&A, private credit, and wealth advisory — built AI-native for the 1.9 million American companies too small for Wall Street and too valuable to be left to brokers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontUI.variable} ${fontEditorial.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <LenisProvider>
          <NavShell />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
