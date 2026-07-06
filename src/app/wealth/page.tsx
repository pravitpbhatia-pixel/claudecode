import type { Metadata } from "next";
import { ServiceBrief } from "@/components/satellite/ServiceBrief";
import { SERVICE_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Wealth Advisory — Siddwell",
  description: "When an owner exits, a genuine search for the right manager — not a referral kickback.",
};

export default function WealthPage() {
  return <ServiceBrief service={SERVICE_DATA.wealth} />;
}
