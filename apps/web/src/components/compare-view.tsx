"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { getDeal } from "@/lib/api";
import { project, scenarios } from "@/lib/finance";
import { money, years } from "@/lib/format";
import { update, usePortal } from "@/lib/portal-store";
import { assetHref } from "@/lib/routes";
import type { Deal } from "@/lib/types";
import { btn, cx, link, note, primary, soft } from "@/lib/ui";
import { PickDialog } from "./pick-dialog";
import { Headline, Legal, Scene, StatusTag } from "./primitives";
import { ScenarioSwitcher } from "./scenario-switcher";

const row =
  "grid grid-cols-[20%_repeat(2,minmax(0,1fr))] border-b border-line py-[1.15rem] leading-[1.6] text-sub max-laptop:grid-cols-[21%_repeat(2,minmax(0,1fr))] max-tablet:grid-cols-2 max-tablet:py-[.9rem] max-phablet:text-[.965rem] [&>div]:px-[clamp(14px,2vw,32px)] [&>div:first-child]:pl-0 [&>div:last-child]:border-l [&>div:last-child]:border-line [&>div:last-child]:pr-0 max-tablet:[&>div:nth-child(2)]:pl-0 max-phablet:[&>div]:px-[.7rem] max-phablet:[&>div]:[overflow-wrap:anywhere]";
const label =
  "cmp-label self-start text-[.98rem] font-normal text-muted max-tablet:col-span-full max-tablet:mb-2 max-phablet:text-[.965rem]";

export function CompareView() {
  const { pair, comparisonScenario: scenario } = usePortal();
  const [swap, setSwap] = useState<0 | 1 | null>(null);
  const two = pair.map((id) => getDeal(id) as Deal);
  const opening = () => update(() => ({ backPage: "bandingkan" }));

  const attrs: [string, (d: Deal) => ReactNode][] = [
    ["Modal proyek", (d) => money(d.capital)],
    ["Proyeksi IRR", (d) => project(d, scenario).irr],
    ["Periode", years],
    ["Kelipatan modal", (d) => project(d, scenario).multiple],
    ["Hasil penjualan", (d) => money(project(d, scenario).sale)],
    [
      "Kesiapan transaksi",
      (d) => (
        <StatusTag
          deal={d}
          className="max-phablet:gap-[.4rem] max-phablet:px-[.52rem] max-phablet:py-[.34rem] max-phablet:text-[.8rem] max-small:text-[.77rem]"
        />
      ),
    ],
    ["Konsep usaha", (d) => d.concept],
    ["Risiko utama", (d) => d.risk],
    ["Operator", (d) => d.operator],
    ["Strategi keluar", (d) => d.exit],
  ];

  return (
    <>
      <Headline>Bandingkan aset</Headline>
      <div className="flex items-center justify-between gap-4 border-t border-line pt-5 max-tablet:flex-col max-tablet:items-start max-phablet:gap-[.7rem] max-phablet:pt-4">
        <strong>Skenario proyeksi</strong>
        <ScenarioSwitcher value={scenario} onChange={(s) => update(() => ({ comparisonScenario: s }))} />
      </div>
      <p className={note}>{scenarios[scenario].note}</p>

      <div className={cx(row, "pt-4 pb-[1.4rem]")}>
        <div className={cx(label, "max-tablet:hidden")}>Aset pilihan</div>
        {two.map((d, i) => (
          <div key={d.id} className="max-phablet:flex max-phablet:flex-col max-phablet:items-start">
            <Link href={assetHref(d.id)} onClick={opening} className="group max-phablet:w-full">
              <Scene
                id={d.id}
                className="mb-4 aspect-[2.65] w-full rounded-[.8rem] max-tablet:aspect-[1.7]"
              />
              <h3 className="mb-[.48rem] text-[clamp(1.36rem,2vw,1.9rem)] text-ink group-hover:text-accent max-tablet:text-[1.32rem] max-phablet:text-[1.22rem]">
                {d.name}
              </h3>
            </Link>
            <div className={cx(soft, "max-phablet:text-[.82rem]")}>{d.city}</div>
            <button
              type="button"
              className={cx(link, "mt-[.7rem] max-phablet:mt-auto max-phablet:pt-[.65rem]")}
              aria-label={`Ganti ${d.name}`}
              onClick={() => setSwap(i as 0 | 1)}
            >
              Ganti aset
            </button>
          </div>
        ))}
      </div>

      <div aria-live="polite">
        {attrs.map(([n, f], i) => (
          <div
            key={n}
            className={cx(row, i < 5 && "items-center text-[1.1rem] font-bold text-ink max-phablet:text-[.965rem]")}
          >
            <div className={label}>{n}</div>
            {two.map((d) => (
              <div key={d.id}>{f(d)}</div>
            ))}
          </div>
        ))}
      </div>

      <div className={row}>
        <div className="max-tablet:hidden" />
        {two.map((d) => (
          <div key={d.id}>
            <Link
              className={cx(btn, primary, "max-phablet:w-full max-phablet:px-[.2rem] max-phablet:text-[.92rem]")}
              href={assetHref(d.id)}
              onClick={opening}
            >
              Lihat kajian
            </Link>
          </div>
        ))}
      </div>
      <Legal />

      {swap !== null && (
        <PickDialog
          open
          index={swap}
          other={pair[1 - swap]}
          markCurrent
          onClose={() => setSwap(null)}
        />
      )}
    </>
  );
}
