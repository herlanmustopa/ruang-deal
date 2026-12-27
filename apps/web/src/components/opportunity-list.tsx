"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronsUpDown, ChevronUp, ListFilter, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getDeals } from "@/lib/api";
import { choices, columns, search, type FilterKey, type Filters, type SortKey } from "@/lib/catalog";
import { project } from "@/lib/finance";
import { money, years } from "@/lib/format";
import { setList, update, usePortal } from "@/lib/portal-store";
import { assetHref, pageHref } from "@/lib/routes";
import type { Deal, ListPage } from "@/lib/types";
import { btn, cx, inline, link, primary } from "@/lib/ui";
import { BookmarkButton } from "./bookmark-button";
import { Hero } from "./hero";
import { Modal } from "./modal";
import { Headline, Legal, Scene, StatusTag } from "./primitives";

type Dialog = "filters" | "order" | null;

export function OpportunityList({ page }: { page: ListPage }) {
  const router = useRouter();
  const portal = usePortal();
  const state = portal.lists[page];
  const home = page === "peluang";
  const [dialog, setDialog] = useState<Dialog>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const saved = useMemo(() => new Set<string>(portal.saved), [portal.saved]);
  const list = search(getDeals(), { ...state, only: home ? undefined : saved });
  const active = Object.keys(state.filters) as FilterKey[];
  const noneSaved = !home && saved.size === 0;
  const { sort } = state;

  /** Remember where the list was, so returning from a detail page restores it. */
  const opening = () => {
    setList(page, { scroll: window.scrollY });
    update(() => ({ backPage: page }));
  };

  // Restore the scroll position recorded before opening a detail page.
  useEffect(() => {
    const y = portalScroll(page);
    if (!y) return;
    const frame = requestAnimationFrame(() => window.scrollTo(0, y));
    return () => cancelAnimationFrame(frame);
  }, [page]);

  const setFilters = (filters: Filters) => setList(page, { filters });
  const sortBy = (key: SortKey | "", ascending?: boolean) =>
    setList(page, {
      sort: { key, ascending: ascending ?? (sort.key === key ? !sort.ascending : true) },
    });
  const clear = () => {
    setList(page, { query: "", filters: {} });
    searchRef.current?.focus();
  };

  return (
    <>
      <Headline>{home ? "Peluang investasi" : "Tersimpan"}</Headline>
      {home && <Hero onOpen={opening} />}
      <section>
        <div className="my-gap mb-4 flex items-center justify-between gap-4 max-tablet:items-start max-phablet:mt-[1.55rem] max-phablet:flex-col max-phablet:items-stretch">
          <h2 className="max-phablet:text-[1.62rem]">
            {home ? "Semua peluang" : "Aset tersimpan"}{" "}
            <span
              aria-live="polite"
              className="ml-[.31em] align-middle font-sans text-[.64em] font-normal tracking-normal text-muted"
            >
              {list.length}
            </span>
          </h2>
          <div className={cx(inline, "gap-4 max-tablet:gap-[.64rem] max-phablet:w-full")}>
            <label className="flex h-[clamp(44px,3.17vw,50px)] w-[clamp(262px,24.7vw,380px)] items-center gap-[.65rem] rounded-[.66rem] border border-line2 bg-paper px-[.9rem] text-[clamp(.95rem,1.16vw,1.12rem)] text-sub focus-within:border-blue focus-within:shadow-[0_0_0_2px_var(--hover)] max-phablet:w-auto max-phablet:min-w-0 max-phablet:flex-1 max-phablet:text-base">
              <Search />
              <input
                ref={searchRef}
                type="search"
                aria-label="Cari aset atau lokasi"
                placeholder="Cari aset atau lokasi"
                autoComplete="off"
                value={state.query}
                onChange={(e) => setList(page, { query: e.target.value })}
                className="w-full min-w-0 bg-transparent outline-none placeholder:text-muted"
              />
            </label>
            <button
              type="button"
              className={cx(
                btn,
                "min-h-[clamp(44px,3.17vw,50px)] px-[1.12rem] text-[clamp(1rem,1.16vw,1.12rem)] font-normal max-phablet:px-[.84rem]",
              )}
              onClick={() => setDialog("filters")}
            >
              <SlidersHorizontal />
              Filter{active.length ? ` (${active.length})` : ""}
            </button>
          </div>
        </div>

        {active.length > 0 && (
          <div className="mb-[.7rem] flex flex-wrap items-center gap-x-[1.15rem] gap-y-3">
            {active.map((k) => (
              <button
                key={k}
                type="button"
                aria-label={`Hapus filter ${state.filters[k]}`}
                onClick={() => setFilters(Object.fromEntries(active.filter((x) => x !== k).map((x) => [x, state.filters[x]])))}
                className={cx(inline, "rounded-[.42rem] bg-hover px-[.85rem] py-[.55rem] text-[.9rem] font-normal text-sub [&_svg]:w-4")}
              >
                {state.filters[k]} <X />
              </button>
            ))}
            <button type="button" className="text-[.9rem] text-accent" onClick={clear}>
              Hapus semua
            </button>
          </div>
        )}

        {list.length === 0 ? (
          <div className="border-y border-line px-4 py-12 text-center">
            <h3>{noneSaved ? "Belum ada aset tersimpan" : "Aset tidak ditemukan"}</h3>
            <p className="mx-auto mt-[.6rem] mb-[1.45rem] text-muted">
              {noneSaved
                ? "Tekan ikon penanda pada aset yang ingin Anda tinjau kembali."
                : "Coba kata kunci lain atau longgarkan filter."}
            </p>
            {noneSaved ? (
              <Link className={btn} href={pageHref.peluang}>
                Lihat peluang
              </Link>
            ) : (
              <button type="button" className={btn} onClick={clear}>
                Atur ulang pencarian
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="hidden justify-end max-tablet:flex">
              <button
                type="button"
                className={cx(inline, "-mt-2 min-h-[34px] text-[.9rem] font-normal text-sub")}
                onClick={() => setDialog("order")}
              >
                <ListFilter />
                {sort.key ? `${columns[sort.key]} ${sort.ascending ? "↑" : "↓"}` : "Urutkan"}
              </button>
            </div>
            <DealTable
              list={list}
              sort={sort}
              onSort={(k) => sortBy(k)}
              onOpen={(d) => {
                opening();
                router.push(assetHref(d.id));
              }}
              onLink={opening}
            />
          </>
        )}
      </section>
      <Legal />

      <FilterDialog
        open={dialog === "filters"}
        filters={state.filters}
        onClose={() => setDialog(null)}
        onApply={(f) => {
          setFilters(f);
          setDialog(null);
        }}
      />
      <Modal open={dialog === "order"} title="Urutkan peluang" onClose={() => setDialog(null)}>
        {(Object.entries(columns) as [SortKey, string][]).map(([k, n]) => (
          <div key={k} className="flex items-center justify-between gap-4 pb-4 text-[.96rem]">
            <span>{n}</span>
            <div className={inline}>
              {["Naik", "Turun"].map((v, i) => (
                <button
                  key={v}
                  type="button"
                  className={cx(btn, "px-[.8rem] py-[.45rem] text-[.89rem]", sort.key === k && sort.ascending === !i && primary)}
                  onClick={() => {
                    sortBy(k, i === 0);
                    setDialog(null);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          className={link}
          onClick={() => {
            sortBy("", true);
            setDialog(null);
          }}
        >
          Urutan awal
        </button>
      </Modal>
    </>
  );
}

/** Reads the stored scroll without subscribing: only needed once on mount. */
function portalScroll(page: ListPage) {
  let y = 0;
  update((s) => {
    y = s.lists[page].scroll;
    return y ? { lists: { ...s.lists, [page]: { ...s.lists[page], scroll: 0 } } } : {};
  });
  return y;
}

const cell = "border-b border-line py-[.72rem] pr-[.6rem] pl-0 text-[clamp(1rem,1.41vw,1.36rem)] max-laptop:text-base max-tablet:block max-tablet:border-none max-tablet:p-0 max-tablet:text-base max-tablet:font-bold max-small:text-[.94rem] max-tiny:text-[.85rem] large:max-phone:text-[.84rem]";
const narrow = "hidden max-tablet:mb-1 max-tablet:block max-tablet:text-[.84rem] max-tablet:font-normal max-tablet:text-muted max-phablet:text-[.8rem] max-small:text-[.76rem] max-tiny:text-[.73rem]";

function DealTable({
  list,
  sort,
  onSort,
  onOpen,
  onLink,
}: {
  list: Deal[];
  sort: { key: SortKey | ""; ascending: boolean };
  onSort: (k: SortKey) => void;
  onOpen: (d: Deal) => void;
  onLink: () => void;
}) {
  const widths = [
    "w-[36%] pl-[.6rem] max-wide:w-[35%] max-laptop:w-[33%] max-laptop:pl-0",
    "w-[15%] max-laptop:w-[16%]",
    "w-[14.2%] max-wide:w-[14%] max-laptop:w-[15%]",
    "w-[12.2%] max-wide:w-[11%] max-laptop:w-[10%]",
    "",
  ];
  return (
    <table aria-label="Daftar aset" className="w-full table-fixed border-collapse text-left max-tablet:block">
      <thead className="max-tablet:hidden">
        <tr>
          {(Object.entries(columns) as [SortKey, string][]).map(([k, v], i) => (
            <th
              key={k}
              scope="col"
              aria-sort={sort.key !== k ? "none" : sort.ascending ? "ascending" : "descending"}
              className={cx(
                "group border-b border-line py-[.35rem] font-normal text-[clamp(.88rem,1.13vw,1.1rem)] text-sub max-laptop:text-[.88rem]",
                widths[i],
              )}
            >
              <button
                type="button"
                onClick={() => onSort(k)}
                className={cx(
                  inline,
                  "min-h-[2.35rem] justify-start font-normal hover:text-accent group-aria-[sort=ascending]:text-accent group-aria-[sort=descending]:text-accent max-wide:gap-[.23rem] [&_svg]:w-[1em]",
                )}
              >
                {v}{" "}
                {sort.key === k ? sort.ascending ? <ChevronUp /> : <ChevronDown /> : <ChevronsUpDown />}
              </button>
            </th>
          ))}
          <th aria-label="Simpan" className="w-[4.3rem] border-b border-line max-wide:w-[3.35rem] max-laptop:w-[2.85rem]" />
        </tr>
      </thead>
      <tbody className="max-tablet:block">
        {list.map((d) => (
          <tr
            key={d.id}
            onClick={() => onOpen(d)}
            className="relative cursor-pointer transition-colors hover:bg-hover max-tablet:grid max-tablet:grid-cols-[1.22fr_1fr_.78fr] max-tablet:gap-x-0 max-tablet:gap-y-[.78rem] max-tablet:border-t max-tablet:border-line max-tablet:py-4"
          >
            <td className={cx(cell, "max-tablet:col-span-full max-tablet:pr-[2.35rem]")}>
              <Link
                href={assetHref(d.id)}
                onClick={(e) => {
                  e.stopPropagation();
                  onLink();
                }}
                className="flex items-center gap-[clamp(12px,1.26vw,22px)] leading-[1.28] font-bold tracking-[-.035em] max-wide:gap-3 max-tablet:text-[1.1rem] max-phablet:text-[1.04rem]"
              >
                <Scene
                  id={d.id}
                  className="aspect-[2.21] flex-[0_0_clamp(108px,11.9vw,186px)] rounded-[.7rem] max-wide:aspect-[1.68] max-wide:basis-[9.7vw] max-laptop:hidden max-tablet:block max-tablet:basis-[108px] max-phablet:aspect-[1.22] max-phablet:basis-[27%]"
                />
                <span>
                  {d.name}
                  <small className="mt-[.36rem] block text-[clamp(.85rem,1.1vw,1.065rem)] font-normal tracking-[-.012em] text-muted max-phablet:text-[.84rem] max-phablet:leading-[1.32]">
                    {d.city}
                  </small>
                </span>
              </Link>
            </td>
            <td className={cell}>
              <span className={narrow}>Modal proyek</span>
              {money(d.capital)}
            </td>
            <td className={cell}>
              <span className={narrow}>Proyeksi IRR</span>
              {project(d).irr}
            </td>
            <td className={cell}>
              <span className={narrow}>Periode</span>
              {years(d)}
            </td>
            <td className={cx(cell, "max-tablet:absolute max-tablet:top-8 max-tablet:right-[3.25rem] max-phablet:static max-phablet:col-span-full max-phablet:row-start-2")}>
              <StatusTag
                deal={d}
                className="max-laptop:gap-[.38rem] max-laptop:px-[.57rem] max-laptop:py-[.36rem] max-laptop:text-[.85rem] max-phablet:font-normal"
              />
            </td>
            <td className={cx(cell, "text-right max-wide:pr-0 max-tablet:absolute max-tablet:top-[1.56rem] max-tablet:-right-[.48rem] max-phablet:top-[.94rem]")}>
              <BookmarkButton deal={d} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function FilterDialog({
  open,
  filters,
  onClose,
  onApply,
}: {
  open: boolean;
  filters: Filters;
  onClose: () => void;
  onApply: (f: Filters) => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  return (
    <Modal open={open} title="Filter peluang" onClose={onClose}>
      <form
        ref={formRef}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          onApply(
            Object.fromEntries([...data].filter(([, v]) => v).map(([k, v]) => [k, String(v)])) as Filters,
          );
        }}
      >
        {(Object.entries(choices) as [FilterKey, (typeof choices)[FilterKey]][]).map(([k, c]) => (
          <label key={k} className="my-[1.15rem] block text-[.93rem] text-sub">
            {c.label}
            <span className="relative mt-[.4rem] block">
              <select
                name={k}
                defaultValue={filters[k] ?? ""}
                className="w-full appearance-none rounded-[.6rem] border border-line2 bg-paper py-[.72rem] pr-[2.4rem] pl-[.85rem] text-base text-ink"
              >
                <option value="">Semua</option>
                {c.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-[.8rem] -translate-y-1/2" />
            </span>
          </label>
        ))}
        <div className="mt-[1.85rem] flex items-center justify-between gap-4">
          <button
            type="button"
            className={link}
            onClick={() => formRef.current?.querySelectorAll("select").forEach((s) => (s.selectedIndex = 0))}
          >
            Atur ulang
          </button>
          <button type="submit" className={cx(btn, primary)}>
            Terapkan filter
          </button>
        </div>
      </form>
    </Modal>
  );
}
