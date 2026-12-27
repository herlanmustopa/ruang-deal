import type { Metadata } from "next";
import { OpportunityList } from "@/components/opportunity-list";

export const metadata: Metadata = { title: "Tersimpan" };

export default function SavedPage() {
  return <OpportunityList page="tersimpan" />;
}
