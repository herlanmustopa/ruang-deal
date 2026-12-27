import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import architecture from "@/assets/images/architecture.webp";
import { project } from "@/lib/finance";
import { DATA_DATE, money, statusLabel, years } from "@/lib/format";
import type { Deal, ScenarioIndex } from "@/lib/types";
import { cx, inline } from "@/lib/ui";

/** One pane of the shared architecture photograph. Decorative. */
export function Scene({ id, className }: { id: Deal["id"]; className?: string }) {
  return (
    <span aria-hidden="true" className={cx("scene", id, className)}>
      <Image src={architecture} alt="" priority={false} />
    </span>
  );
}

export function StatusTag({ deal, className }: { deal: Deal; className?: string }) {
  return (
    <span
      className={cx(
        "tag",
        !deal.ready && "conditional",
        inline,
        "rounded-[2rem] px-[.83em] py-[.33em] text-[clamp(.88rem,1.1vw,1.08rem)] leading-[1.3] whitespace-nowrap align-middle",
        deal.ready ? "bg-good text-ok" : "bg-warn text-pending",
        className,
      )}
    >
      {statusLabel(deal)}
    </span>
  );
}

export function Place({ deal, className }: { deal: Deal; className?: string }) {
  return (
    <div
      className={cx(
        inline,
        "justify-start gap-[.7rem] text-[clamp(.98rem,1.16vw,1.15rem)] align-middle large:flex-wrap",
        className,
      )}
    >
      <MapPin className="size-[1.1em] max-tiny:hidden" strokeWidth={2.3} />
      {deal.city}
      <b className="mx-[.15em] text-[.8em]">·</b>
      {deal.type}
    </div>
  );
}

export function Metrics({
  deal,
  scenario = 1,
  className,
  tone = "light",
}: {
  deal: Deal;
  scenario?: ScenarioIndex;
  className?: string;
  /** "hero" sits on a dark photograph. */
  tone?: "hero" | "light";
}) {
  const items = [
    ["Modal proyek", money(deal.capital)],
    ["Proyeksi IRR", project(deal, scenario).irr],
    ["Periode", years(deal)],
  ];
  return (
    <dl
      className={cx(
        "flex items-stretch gap-[clamp(1rem,2.13vw,2.1rem)] leading-[1.15] max-wide:gap-[1.42rem] max-phablet:justify-between max-phablet:gap-0 large:flex-wrap large:gap-y-[.78rem]",
        className,
      )}
    >
      {items.map(([k, v], i) => (
        <div
          key={k}
          className={cx(
            i > 0 &&
              "border-l pl-[clamp(1rem,2.13vw,2.1rem)] max-wide:pl-[1.42rem] max-phablet:pl-[clamp(.72rem,4.25vw,2rem)] max-small:pl-[.72rem] large:max-phone:pl-[.45rem]",
            i > 0 && (tone === "hero" ? "border-white/60" : "border-line2"),
          )}
        >
          <dt
            className={cx(
              "text-[clamp(.9rem,1.16vw,1.16rem)] tracking-[-.017em] max-laptop:text-[.9rem] max-phablet:text-[clamp(.8rem,3.32vw,.95rem)] max-small:text-[.76rem] max-tiny:text-[.7rem] large:max-phone:text-[.73rem]",
              tone === "light" && "text-muted",
            )}
          >
            {k}
          </dt>
          <dd className="mt-[.46rem] text-[clamp(1.44rem,1.94vw,1.94rem)] font-bold tracking-[-.036em] whitespace-nowrap max-phablet:mt-[.4rem] max-phablet:text-[clamp(1.03rem,4.6vw,1.35rem)] max-small:text-base max-tiny:text-[.84rem] large:max-phone:text-[.89rem] [.measures_&]:text-[clamp(1.2rem,1.75vw,1.7rem)] [.measures_&]:max-laptop:text-[1.15rem] [.measures_&]:max-phablet:text-[clamp(1.03rem,4.6vw,1.35rem)] [.measures_&]:max-small:text-base">
            {v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function DataBadge() {
  return <span className={cx(inline, "dot whitespace-nowrap text-muted max-phablet:gap-[.4rem]")}>Data simulasi</span>;
}

export function Headline({ children }: { children: ReactNode }) {
  return (
    <div className="mt-[clamp(24px,2vw,32px)] mb-[clamp(20px,1.65vw,26px)] flex items-center justify-between gap-4 max-phablet:mt-[1.35rem] max-phablet:mb-[1.06rem] max-phablet:flex-wrap max-phablet:gap-[.52rem]">
      <h1 className="max-tiny:text-[1.47rem]">{children}</h1>
      <div
        className={cx(
          inline,
          "gap-[1.2rem] text-[clamp(.9rem,1.19vw,1.16rem)] text-sub max-phablet:text-[.81rem] max-small:text-[.76rem]",
        )}
      >
        <DataBadge />
        <span className={cx(inline, "divider-before gap-[.7rem] before:mr-[.4rem] before:h-[1.28em]! max-phablet:hidden")}>
          <Calendar />
          {DATA_DATE}
        </span>
      </div>
    </div>
  );
}

export function Legal() {
  return (
    <p className="max-w-[88ch] pt-[1.55rem] pb-[2.8rem] text-[.9rem] leading-[1.6] text-muted">
      Seluruh aset, dokumen, dan angka di sini bersifat fiktif. Proyeksi menggunakan asumsi simulasi. Kesiapan
      transaksi tidak menjamin kelayakan usaha atau hasil investasi.
    </p>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="[&+&]:mt-[1.8rem] max-phablet:[&+&]:mt-[1.47rem]">
      <h3>{title}</h3>
      <p>{children}</p>
    </section>
  );
}

export function Facts({ items, className }: { items: [string, ReactNode][]; className?: string }) {
  return (
    <dl className={cx("mt-[.55rem] [&+h3]:mt-[1.8rem]", className)}>
      {items.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 border-b border-line py-[.82rem]">
          <dt className="text-[.94rem] text-muted">{k}</dt>
          <dd className="text-right font-bold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
