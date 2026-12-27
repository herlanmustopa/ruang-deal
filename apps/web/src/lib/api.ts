import { deals } from "@/fixtures/deals";
import type { Deal } from "./types";

/**
 * Satu-satunya pintu akses data aset. Saat ini membaca fixture sintetis;
 * nanti diganti klien TypeScript yang dihasilkan dari contracts/openapi.yaml
 * (Go API, /api/v1/*) tanpa mengubah komponen.
 */
export function getDeals(): readonly Deal[] {
  return deals;
}

export function getDeal(id: string): Deal | undefined {
  return deals.find((d) => d.id === id);
}

export function isDealId(id: unknown): id is Deal["id"] {
  return typeof id === "string" && deals.some((d) => d.id === id);
}
