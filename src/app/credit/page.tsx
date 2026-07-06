import type { Metadata } from "next";
import { ServiceBrief } from "@/components/satellite/ServiceBrief";
import { SERVICE_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Private Credit & Debt — Siddwell",
  description: "A competitive process against the right lenders — not the first term sheet you're handed.",
};

export default function CreditPage() {
  return <ServiceBrief service={SERVICE_DATA.credit} />;
}
