import type { Metadata } from "next";
import { ServiceBrief } from "@/components/satellite/ServiceBrief";
import { SERVICE_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "M&A — Siddwell",
  description: "We represent sellers and run real auctions.",
};

export default function MAPage() {
  return <ServiceBrief service={SERVICE_DATA.ma} />;
}
