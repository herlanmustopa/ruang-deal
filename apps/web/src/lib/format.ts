import type { Deal } from "./types";

/** Format angka dengan pemisah Indonesia. */
export const nf = (n: number, min = 0, max = 2) =>
  n.toLocaleString("id-ID", { maximumFractionDigits: max, minimumFractionDigits: min });

export const money = (n: number) => `Rp${nf(n)} miliar`;

export const statusLabel = (d: Deal) => (d.ready ? "Ready to Deal" : "Conditional");

export const years = (d: Deal) => `${d.cash.length} tahun`;

/** Tanggal pembaruan data demo. */
export const DATA_DATE = "24 Des 2026";
