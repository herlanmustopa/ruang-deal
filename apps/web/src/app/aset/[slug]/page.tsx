import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssetDetail } from "@/components/asset-detail";
import { getDeal, getDeals } from "@/lib/api";

// Static export: every asset page is generated at build time; unknown slugs 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getDeals().map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/aset/[slug]">): Promise<Metadata> {
  const deal = getDeal((await params).slug);
  if (!deal) return {};
  return {
    title: deal.name,
    description: `${deal.city} · ${deal.type}. ${deal.concept}`,
    openGraph: { title: `${deal.name} · Ruang Deal`, description: deal.concept, type: "article" },
  };
}

export default async function AssetPage({ params }: PageProps<"/aset/[slug]">) {
  const deal = getDeal((await params).slug);
  if (!deal) notFound();
  // key: a fresh detail state per asset, as the demo reset tab and scenario on each open.
  return <AssetDetail key={deal.id} deal={deal} />;
}
