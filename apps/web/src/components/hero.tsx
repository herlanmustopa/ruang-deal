"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getDeal } from "@/lib/api";
import { update, usePortal } from "@/lib/portal-store";
import { assetHref } from "@/lib/routes";
import type { Deal, DealId } from "@/lib/types";
import { btn, cx, iconBtn, inline } from "@/lib/ui";
import { BookmarkButton } from "./bookmark-button";
import { Metrics, Place, Scene } from "./primitives";

const featured: DealId[] = ["dago", "cikarang", "setiabudi"];

export function Hero({ onOpen }: { onOpen: () => void }) {
  const { slide } = usePortal();
  const d = getDeal(featured[slide]) as Deal;
  const move = (step: number) => update((s) => ({ slide: (s.slide + step + featured.length) % featured.length }));
  const pagerBtn = cx(
    iconBtn,
    "border-[1.5px] border-white bg-[#07142436] backdrop-blur-[6px] hover:bg-[#08182bc9] max-phablet:size-[42px] max-phablet:text-base",
  );

  return (
    <section
      aria-label="Pilihan analis"
      aria-roledescription="karusel"
      className="hero relative isolate flex min-h-[clamp(318px,24.8vw,385px)] items-center overflow-hidden rounded-[clamp(15px,1.45vw,22px)] bg-[#081a30] text-white max-laptop:min-h-[312px] max-phablet:block max-phablet:min-h-0 max-phablet:rounded-2xl"
    >
      <Scene id={d.id} className="absolute inset-0 -z-[2] max-phablet:bottom-auto max-phablet:h-[58%]" />
      <div className="hero-shade absolute inset-0 -z-[1]" />
      <BookmarkButton deal={d} overlay />
      <div className="feature w-full px-[clamp(30px,3.1vw,50px)] py-[clamp(24px,2vw,34px)] max-phablet:px-[1.2rem] max-phablet:pt-[clamp(140px,36vw,198px)] max-phablet:pb-[1.18rem] max-small:px-[.96rem]">
        <div className="kicker flex items-center gap-[1.12rem] text-[clamp(.78rem,1vw,1rem)] font-bold tracking-[.23em] text-[#ffdd91] max-phablet:gap-[.65rem] max-phablet:text-[.76rem] max-phablet:tracking-[.18em] max-phablet:[text-shadow:0_1px_5px_#08182d]">
          PILIHAN ANALIS
        </div>
        <h2 className="mt-[clamp(10px,.9vw,16px)] mb-[.48rem] text-[clamp(2.6rem,4vw,3.87rem)] leading-[1.09] tracking-[-.038em] [text-shadow:0_1px_6px_#04132224] max-laptop:text-[2.5rem] max-phablet:mt-[.6rem] max-phablet:mb-[.38rem] max-phablet:text-[clamp(1.71rem,7.4vw,2.5rem)] phablet:[.hero>.scene:not(.dago)~.feature_&]:text-[clamp(2.2rem,3.72vw,3.55rem)]">
          <Link href={assetHref(d.id)} onClick={onOpen} className="hover:text-[#fff1cc]">
            {d.name}
          </Link>
        </h2>
        <Place deal={d} className="max-phablet:gap-[.44rem] max-phablet:text-[.89rem] max-small:gap-[.29rem] max-small:text-[.83rem]" />
        <Metrics
          deal={d}
          tone="hero"
          className="mt-[clamp(22px,1.93vw,33px)] mb-[clamp(24px,2.18vw,38px)] max-phablet:mt-[1.28rem] max-phablet:mb-6"
        />
        <Link
          href={assetHref(d.id)}
          onClick={onOpen}
          className={cx(
            btn,
            "min-h-[clamp(44px,3.36vw,52px)] border-transparent bg-white px-[1.6rem] py-0 text-[clamp(1rem,1.24vw,1.19rem)] font-bold text-[#09172e] hover:bg-[#e3efff] max-phablet:px-[1.05rem] max-phablet:text-[.97rem] max-tiny:px-[.84rem]",
          )}
        >
          Lihat kajian
        </Link>
      </div>
      <div
        className={cx(
          inline,
          "absolute right-8 bottom-[clamp(24px,2vw,33px)] gap-4 text-[1.15rem] text-white max-laptop:right-[1.28rem] max-laptop:gap-[.67rem] max-phablet:right-[1.14rem] max-phablet:bottom-[1.18rem] max-phablet:gap-[.54rem] max-small:right-[.96rem] max-tiny:gap-[.34rem]",
        )}
      >
        <span
          aria-live="polite"
          aria-label={`Pilihan ${slide + 1} dari ${featured.length}`}
          className="mr-[.62rem] text-[1.1rem] [text-shadow:0_1px_5px_#0008] max-phablet:mr-1 max-phablet:text-[.85rem] max-small:hidden large:max-phone:hidden"
        >
          0{slide + 1}
          <i className="mx-[.66rem] not-italic opacity-80 max-phablet:mx-[.32rem]">/</i>0{featured.length}
        </span>
        <button type="button" className={pagerBtn} aria-label="Pilihan sebelumnya" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button type="button" className={pagerBtn} aria-label="Pilihan berikutnya" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  );
}
