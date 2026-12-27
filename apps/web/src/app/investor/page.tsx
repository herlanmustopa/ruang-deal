import type { Metadata } from "next";
import { OpportunityList } from "@/components/opportunity-list";

export const metadata: Metadata = { title: "Peluang" };

export default function OpportunitiesPage() {
  return <OpportunityList page="peluang" />;
}
