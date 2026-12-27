"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChartNoAxesColumnIncreasing, ChevronDown, ChevronLeft, FileText } from "lucide-react";
import { useRef, useState } from "react";
import { BASE, project, scenarios } from "@/lib/finance";
import { money, nf } from "@/lib/format";
import { update, usePortal } from "@/lib/portal-store";
import { pageHref, pageLabel } from "@/lib/routes";
import type { Deal, ScenarioIndex } from "@/lib/types";
import { btn, cx, inline, link, note, primary, soft } from "@/lib/ui";
import { BookmarkButton } from "./bookmark-button";
import { PickDialog } from "./pick-dialog";
import { DataBadge, Facts, Legal, Metrics, Place, Scene, Section, StatusTag } from "./primitives";
import { ScenarioSwitcher } from "./scenario-switcher";

const tabs = ["Ringkasan", "Arus kas", "Risiko", "Dokumen"] as const;
type Tab = 0 | 1 | 2 | 3;

const grade = (d: Deal) =>
  d.ready
    ? "Tim simulasi sudah menelaah kewenangan penjual, dokumen hak, penguasaan fisik, riwayat sengketa, dan jalur transaksi. Kelayakan usaha perlu dinilai terpisah."
    : `Masih ada syarat transaksi yang belum terpenuhi. ${d.doc}`;

export function AssetDetail({ deal: d }: { deal: Deal }) {
  const router = useRouter();
  const { backPage, comparisonScenario } = usePortal();
  // Opened from the comparison page with a non-base scenario: show that cash flow.
  const fromCompare = backPage === "bandingkan" && comparisonScenario !== BASE;
  const [view, setView] = useState<{ tab: Tab; scenario: ScenarioIndex } | null>(null);
  const tab = view?.tab ?? (fromCompare ? 1 : 0);
  const scenario = view?.scenario ?? (backPage === "bandingkan" ? comparisonScenario : BASE);
  const [picking, setPicking] = useState(false);
  const tabsRef = useRef<HTMLElement>(null);

  const show = (t: Tab, s: ScenarioIndex = BASE) => {
    setView({ tab: t, scenario: s });
    requestAnimationFrame(() => {
      document.getElementById(`tab-${t}`)?.focus({ preventScroll: true });
      if (tabsRef.current && tabsRef.current.getBoundingClientRect().top < 0) tabsRef.current.scrollIntoView();
    });
  };

  return (
    <div className="max-phablet:pb-[calc(85px+env(safe-area-inset-bottom))]">
      <div className="my-[1.38rem] flex items-center justify-between gap-4 text-sub max-phablet:mt-[.86rem] max-phablet:mb-4 max-phablet:text-[.97rem]">
        <Link className={cx(inline, "hover:text-accent max-phablet:gap-[.32rem]")} href={pageHref[backPage]} scroll={false}>
          <ChevronLeft />
          {pageLabel[backPage]}
        </Link>
        <DataBadge />
      </div>

      <section className="mb-[1.65rem] grid grid-cols-2 items-stretch gap-[clamp(24px,3vw,52px)] max-wide:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] max-laptop:grid-cols-[1fr_1.35fr] max-tablet:block max-phablet:mb-[1.44rem]">
        <div className="detail-photo relative min-h-[295px] max-tablet:aspect-[2.68] max-tablet:min-h-0 max-phablet:aspect-[2.62]">
          <Scene id={d.id} className="absolute inset-0 rounded-[1.12rem] max-phablet:rounded-[.78rem]" />
          <BookmarkButton deal={d} overlay />
        </div>
        <div className="self-center py-[.6rem] max-tablet:mt-3 max-phablet:mt-4 max-phablet:p-0">
          <h1 className="text-[clamp(2.12rem,3.15vw,3rem)] max-laptop:text-[2rem] max-tablet:text-[2.3rem] max-phablet:text-[clamp(1.9rem,8.8vw,2.45rem)]">
            {d.name}
          </h1>
          <Place
            deal={d}
            className="mt-[.66rem] text-sub max-phablet:mt-[.55rem] max-phablet:gap-2 max-phablet:text-[.95rem] max-small:gap-[.29rem] max-small:text-[.83rem]"
          />
          <div className="mt-4 max-phablet:mt-[.86rem]">
            <StatusTag deal={d} className="max-phablet:rounded-[.52rem] max-phablet:text-[.88rem]" />
          </div>
          <div className="measures my-[1.45rem] border-t border-line pt-[1.35rem] max-phablet:mt-4 max-phablet:mb-0 max-phablet:pt-4">
            <Metrics
              deal={d}
              scenario={tab === 1 ? scenario : BASE}
              className="max-wide:gap-[1.22rem] max-laptop:gap-[.86rem] max-phablet:gap-0"
            />
          </div>
          <div className="max-phablet:fixed max-phablet:inset-x-0 max-phablet:bottom-0 max-phablet:z-[2] max-phablet:block max-phablet:border-t max-phablet:border-line max-phablet:bg-page max-phablet:px-edge max-phablet:pt-[.8rem] max-phablet:pb-[calc(.85rem+env(safe-area-inset-bottom))]">
            <button
              type="button"
              className={cx(btn, primary, "max-phablet:min-h-12 max-phablet:w-full max-phablet:text-[1.06rem]")}
              onClick={() => setPicking(true)}
            >
              <ChartNoAxesColumnIncreasing />
              Bandingkan aset
            </button>
          </div>
        </div>
      </section>

      <nav
        ref={tabsRef}
        aria-label="Bagian kajian"
        className="flex items-center gap-[clamp(24px,3vw,50px)] border-b border-line2 max-phablet:justify-between max-phablet:gap-0 large:flex-wrap"
      >
        {tabs.map((t, i) => (
          <button
            key={t}
            id={`tab-${i}`}
            type="button"
            aria-pressed={tab === i}
            onClick={() => show(i as Tab)}
            className={cx(
              "relative inline-flex min-h-[3.6rem] items-center px-[.48rem] text-[clamp(1rem,1.23vw,1.18rem)] font-normal tracking-[-.025em] whitespace-nowrap text-sub hover:text-accent max-phablet:min-h-12 max-phablet:px-[.18rem] max-phablet:text-[clamp(.9rem,3.86vw,1.04rem)] max-small:text-[.86rem] max-tiny:text-[.8rem] large:max-phone:text-[.79rem]",
              tab === i && "current font-bold text-ink",
            )}
          >
            {t}
          </button>
        ))}
      </nav>

      <div
        role="region"
        aria-label={tabs[tab]}
        className="min-h-[42vh] border-b border-line py-8 text-[1.0625rem] leading-[1.68] max-phablet:py-[1.35rem] max-phablet:text-base max-phablet:leading-[1.6] [&_h3]:text-[clamp(1.45rem,1.9vw,1.9rem)] [&_h3]:leading-[1.25] max-phablet:[&_h3]:text-[1.52rem] [&_p]:mt-[.63rem] [&_p]:max-w-[68ch] [&_p]:text-sub max-phablet:[&_p]:mt-[.53rem]"
      >
        {tab === 0 && <Summary d={d} onDocs={() => show(3)} />}
        {tab === 1 && <CashFlow d={d} scenario={scenario} onScenario={(s) => setView({ tab: 1, scenario: s })} />}
        {tab === 2 && <Risks d={d} onConservative={() => show(1, 0)} />}
        {tab === 3 && <Documents d={d} />}
      </div>
      <Legal />

      <PickDialog
        open={picking}
        index={1}
        other={d.id}
        onClose={() => setPicking(false)}
        onChosen={() => {
          update(() => ({ comparisonScenario: scenario }));
          router.push(pageHref.bandingkan);
        }}
      />
    </div>
  );
}

function Two({ main, aside }: { main: React.ReactNode; aside: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1.48fr)_minmax(0,1fr)] gap-[clamp(36px,6.1vw,104px)] max-wide:gap-[2.1rem] max-laptop:grid-cols-1 max-phablet:gap-[1.55rem]">
      <div>{main}</div>
      <aside className="border-l border-line pl-[clamp(26px,3vw,48px)] max-wide:pl-[2.1rem] max-laptop:border-t max-laptop:border-l-0 max-laptop:pt-[1.65rem] max-laptop:pl-0">
        {aside}
      </aside>
    </div>
  );
}

function Summary({ d, onDocs }: { d: Deal; onDocs: () => void }) {
  return (
    <Two
      main={
        <>
          <Section title="Konsep usaha">{d.concept}</Section>
          <Section title="Risiko utama">{d.risk}</Section>
          <Section title="Operator">{d.operator}</Section>
          <Section title="Strategi keluar">{d.exit}</Section>
        </>
      }
      aside={
        <>
          <h3>Profil aset</h3>
          <Facts
            items={[
              ["Luas tanah", d.area],
              ["Luas bangunan", d.building],
              ["Akuisisi", money(d.capital - d.setup)],
              ["Penyiapan aset", money(d.setup)],
            ]}
          />
          <h3>Kesiapan transaksi</h3>
          <p>{grade(d)}</p>
          <button type="button" className={cx(link, "mt-[1.1rem]")} onClick={onDocs}>
            Tinjau dokumen
          </button>
        </>
      }
    />
  );
}

function CashFlow({
  d,
  scenario,
  onScenario,
}: {
  d: Deal;
  scenario: ScenarioIndex;
  onScenario: (s: ScenarioIndex) => void;
}) {
  const m = project(d, scenario);
  const last = d.cash.length;
  return (
    <>
      <div className="flex items-center justify-between gap-4 max-tablet:flex-col max-tablet:items-start">
        <h3>Simulasi arus kas</h3>
        <ScenarioSwitcher value={scenario} onChange={onScenario} />
      </div>
      <p className={note}>{scenarios[scenario].note}</p>
      <Two
        main={
          <>
            <div aria-live="polite">
              <Facts
                className="m-0! flex justify-between gap-4 border-y border-line max-phablet:gap-[.58rem] max-small:gap-[.24rem] large:flex-wrap [&>div]:block [&>div]:border-0 [&>div]:py-[1.15rem] [&_dd]:mt-[.1rem] [&_dd]:text-left [&_dd]:text-[1.42rem] max-wide:[&_dd]:text-[1.23rem] max-phablet:[&_dd]:text-[1.08rem] max-small:[&_dd]:text-[.92rem] max-phablet:[&_dt]:text-[.8rem] max-small:[&_dt]:text-[.76rem]"
                items={[
                  ["IRR proyek", m.irr],
                  ["Kelipatan modal", m.multiple],
                  ["Hasil penjualan", money(m.sale)],
                ]}
              />
            </div>
            <div className="mt-6 mb-[.44rem] flex items-center justify-between gap-4">
              <strong>Arus kas tahunan</strong>
              <span className={soft}>Rp miliar</span>
            </div>
            <table className="mb-[.84rem] w-full border-collapse text-left text-base max-phablet:text-[.91rem] max-small:text-[.86rem] [&_td]:border-b [&_td]:border-line [&_td]:py-[.62rem] [&_th]:border-b [&_th]:border-line [&_th]:py-[.62rem] [&_th]:font-normal [&_tr>:not(:first-child)]:text-right">
              <thead className="text-[.9rem] text-muted max-phablet:text-[.8rem]">
                <tr>
                  <th>Tahun</th>
                  <th>Operasi</th>
                  <th>Aset¹</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {m.flows.map((v, i) => (
                  <tr key={i}>
                    <th>{i === 0 ? "Awal" : i}</th>
                    <td>{i > 0 ? nf(m.op[i - 1], 2, 3) : "—"}</td>
                    <td>{i === 0 ? nf(-d.capital, 2) : i === last ? nf(m.sale, 2, 4) : "—"}</td>
                    <td className="font-bold">{nf(v, 2, 4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={soft}>
              ¹ Kolom aset memuat modal awal proyek dan hasil penjualan di akhir periode. Angka negatif menunjukkan
              pengeluaran.
            </p>
          </>
        }
        aside={
          <>
            <Section title="Asumsi operasi">{d.assumption}</Section>
            <Section title="Strategi keluar">{d.exit}</Section>
            <details open className="mt-[1.6rem] border-t border-line pt-4 [&_p]:text-base">
              <summary className="font-bold">Cara membaca IRR</summary>
              <p>
                IRR adalah tingkat diskonto tahunan yang membuat nilai kini bersih arus kas proyek sama dengan nol.
                Dalam skenario ini, {nf(m.saleShare, 1, 1)}% penerimaan berasal dari penjualan aset.
              </p>
              <p>
                Simulasi sebelum pajak dan pendanaan menggunakan arus kas akhir tahun. Kelipatan modal membagi total
                penerimaan bersih dengan modal awal. Angka dihitung sebelum pembulatan.
              </p>
            </details>
          </>
        }
      />
    </>
  );
}

function Risks({ d, onConservative }: { d: Deal; onConservative: () => void }) {
  const share = nf(project(d, BASE).saleShare, 1, 1);
  return (
    <Two
      main={
        <>
          <Section title="Risiko utama">{d.risk}</Section>
          <Section title="Yang perlu diperiksa">{d.check}</Section>
          <Section title="Ketergantungan pada penjualan">
            {share}% dari total penerimaan dalam skenario dasar berasal dari penjualan aset. Penurunan harga jual atau
            penundaan transaksi akan mengubah hasil proyek.
          </Section>
          <Section title="Kesiapan transaksi">{grade(d)}</Section>
        </>
      }
      aside={
        <>
          <h3>Kepekaan proyeksi IRR</h3>
          <Facts items={scenarios.map((s, i) => [s.label, project(d, i as ScenarioIndex).irr])} />
          <p>
            Dalam skenario konservatif, arus kas operasi turun 20% dan hasil penjualan turun 25%. Kerugian bisa lebih
            besar jika penjualan tertunda atau biaya meningkat.
          </p>
          <button type="button" className={cx(link, "mt-[1.1rem]")} onClick={onConservative}>
            Lihat arus kas konservatif
          </button>
        </>
      }
    />
  );
}

function Documents({ d }: { d: Deal }) {
  const items: [string, string, string][] = [
    [
      "Ringkasan aset",
      `${d.city} · ${d.type}. Luas tanah ${d.area} dan luas bangunan ${d.building}. Nilai akuisisi dalam simulasi sebesar ${money(d.capital - d.setup)}.`,
      "Tersedia",
    ],
    ["Catatan pemeriksaan transaksi", grade(d), d.ready ? "Ditelaah" : "Bersyarat"],
    [d.source, `${d.assumption} Anggaran penyiapan aset sebesar ${money(d.setup)}.`, "Asumsi"],
    ["Tindak lanjut analis", `${d.doc} ${d.check}`, "Perlu ditinjau"],
  ];
  return (
    <div className="max-w-[900px]">
      <h3>Dokumen kajian</h3>
      <p className={note}>
        Contoh ringkasan dokumen per 24 Desember 2026. Tidak ada berkas asli atau data pemilik dalam prototipe ini.
      </p>
      {items.map(([n, v, s], i) => (
        <details key={n} className="doc border-t border-line" open={i === 0}>
          <summary className="flex list-none items-center gap-4 py-4 font-bold [&>svg:last-child]:ml-auto">
            <FileText />
            <span>
              {n}
              <small className="mt-[.2rem] block text-[.88rem] font-normal text-muted">{s}</small>
            </span>
            <ChevronDown />
          </summary>
          <p className="mt-0! pb-[1.32rem] pl-[2.37rem]">{v}</p>
        </details>
      ))}
    </div>
  );
}
