import type { DealId, PortalPage } from "./types";

/** Investor routes from "02 · React vs Next.js dan arsitektur Go". */
export const pageHref: Record<PortalPage, string> = {
  peluang: "/investor/",
  tersimpan: "/investor/tersimpan/",
  bandingkan: "/investor/bandingkan/",
};

export const pageLabel: Record<PortalPage, string> = {
  peluang: "Peluang",
  tersimpan: "Tersimpan",
  bandingkan: "Bandingkan",
};

export const assetHref = (id: DealId) => `/aset/${id}/`;

export type Route = { kind: "page"; page: PortalPage } | { kind: "asset"; id: string } | { kind: "other" };

export function routeOf(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/aset/")) return { kind: "asset", id: path.slice(6) };
  for (const [page, href] of Object.entries(pageHref) as [PortalPage, string][]) {
    if (path === href.replace(/\/$/, "")) return { kind: "page", page };
  }
  return { kind: "other" };
}
