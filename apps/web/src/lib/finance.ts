import { nf } from "./format";
import type { Deal, Scenario, ScenarioIndex } from "./types";

export const scenarios: readonly Scenario[] = [
  {
    label: "Konservatif",
    op: 0.8,
    exit: 0.75,
    note: "Arus kas operasi turun 20% dan hasil penjualan turun 25% dari skenario dasar.",
  },
  { label: "Dasar", op: 1, exit: 1, note: "Menggunakan asumsi operasi dan penjualan dalam kajian awal." },
  {
    label: "Optimistis",
    op: 1.1,
    exit: 1.1,
    note: "Arus kas operasi dan hasil penjualan naik 10% dari skenario dasar.",
  },
];

export const BASE: ScenarioIndex = 1;

export interface Projection {
  /** Arus kas operasi per tahun setelah pengali skenario. */
  op: number[];
  /** Hasil penjualan setelah pengali skenario. */
  sale: number;
  /** Arus kas total: indeks 0 = modal awal (negatif), terakhir termasuk penjualan. */
  flows: number[];
  /** IRR tahunan dalam persen, sebelum pembulatan. */
  rate: number;
  irr: string;
  multiple: string;
  /** Porsi penjualan terhadap total penerimaan, dalam persen. */
  saleShare: number;
}

/**
 * Simulasi demo: arus kas akhir tahun, sebelum pajak dan pendanaan.
 * Mesin produksi akan berada di Go (POST /api/v1/assets/{id}/scenarios).
 */
export function project(d: Deal, i: ScenarioIndex = BASE): Projection {
  const s = scenarios[i];
  const op = d.cash.map((x) => x * s.op);
  const sale = d.sale * s.exit;
  const flows = [-d.capital, ...op];
  flows[flows.length - 1] += sale;
  const rate = 100 * irr(flows);
  const received = sale + op.reduce((sum, v) => sum + v, 0);
  return {
    op,
    sale,
    flows,
    rate,
    irr: `${nf(rate, 1, 1)}%`,
    multiple: `${nf(received / d.capital, 2, 2)}×`,
    saleShare: (100 * sale) / received,
  };
}

/**
 * IRR tahunan dengan bisection. Satu arus keluar di awal dan arus positif
 * sesudahnya menghasilkan satu akar yang unik.
 */
export function irr(flows: number[]): number {
  let lo = -0.99;
  let hi = 5;
  for (let k = 0; k < 65; k++) {
    const mid = (lo + hi) / 2;
    const npv = flows.reduce((sum, v, t) => sum + v / Math.pow(1 + mid, t), 0);
    if (npv > 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
