import type { Metadata } from "next";
import { CompareView } from "@/components/compare-view";

export const metadata: Metadata = { title: "Bandingkan" };

export default function ComparePage() {
  return <CompareView />;
}
