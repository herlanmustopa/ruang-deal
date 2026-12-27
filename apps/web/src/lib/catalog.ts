import { getDeals } from "./api";
import { project } from "./finance";
import { statusLabel } from "./format";
import type { Deal } from "./types";

export const columns = {
  name: "Aset",
  capital: "Modal proyek",
  rate: "Proyeksi IRR",
  years: "Periode",
  ready: "Kesiapan transaksi",
} as const;

export type SortKey = keyof typeof columns;

const ordering: Record<SortKey, (d: Deal) => string | number> = {
  name: (d) => d.name,
  capital: (d) => d.capital,
  rate: (d) => project(d).rate,
  years: (d) => d.cash.length,
  ready: (d) => (d.ready ? 0 : 1),
};

interface Choice {
  label: string;
  options: string[];
  match: (d: Deal, value: string, index: number) => boolean;
}

export const choices = {
  type: {
    label: "Jenis aset",
    options: [...new Set(getDeals().map((d) => d.type))],
    match: (d, v) => d.type === v,
  },
  capital: {
    label: "Modal proyek",
    options: ["Hingga Rp20 miliar", "Di atas Rp20–30 miliar", "Di atas Rp30 miliar"],
    match: (d, _v, i) => (i === 0 ? d.capital <= 20 : i === 1 ? d.capital > 20 && d.capital <= 30 : d.capital > 30),
  },
  ready: {
    label: "Kesiapan transaksi",
    options: ["Ready to Deal", "Conditional"],
    match: (d, v) => statusLabel(d) === v,
  },
  years: {
    label: "Periode",
    options: ["Hingga 5 tahun", "Lebih dari 5 tahun"],
    match: (d, _v, i) => (i === 0 ? d.cash.length <= 5 : d.cash.length > 5),
  },
} satisfies Record<string, Choice>;

export type FilterKey = keyof typeof choices;
export type Filters = Partial<Record<FilterKey, string>>;

export interface Sort {
  key: SortKey | "";
  ascending: boolean;
}

export interface ListQuery {
  query: string;
  filters: Filters;
  sort: Sort;
  /** Batasi ke ID tertentu, mis. aset tersimpan. */
  only?: ReadonlySet<string>;
}

export function search(deals: readonly Deal[], { query, filters, sort, only }: ListQuery): Deal[] {
  const q = query.toLowerCase().trim();
  const list = deals.filter(
    (d) =>
      (!only || only.has(d.id)) &&
      [d.city, d.name, d.type].join(" ").toLowerCase().includes(q) &&
      (Object.entries(filters) as [FilterKey, string][]).every(([k, v]) => {
        const c: Choice = choices[k];
        return c.match(d, v, c.options.indexOf(v));
      }),
  );
  if (sort.key) {
    const by = ordering[sort.key];
    const dir = sort.ascending ? 1 : -1;
    list.sort((a, b) => {
      const x = by(a);
      const y = by(b);
      return dir * (typeof x === "string" ? x.localeCompare(String(y), "id") : x - (y as number));
    });
  }
  return list;
}
