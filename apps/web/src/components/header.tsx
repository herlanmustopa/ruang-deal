"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Moon, Sun } from "lucide-react";
import { useState } from "react";
import brand from "@/assets/images/brand.png";
import brandNight from "@/assets/images/brand-night.png";
import { resetList, usePortal } from "@/lib/portal-store";
import { toggleTheme, usePreferences } from "@/lib/preferences";
import { pageHref, pageLabel, routeOf } from "@/lib/routes";
import type { PortalPage } from "@/lib/types";
import { cx, iconBtn, inline, shell } from "@/lib/ui";
import { PreferencesDialog } from "./preferences-dialog";

export function Header() {
  const route = routeOf(usePathname());
  const { backPage } = usePortal();
  const { dark } = usePreferences();
  const [profileOpen, setProfileOpen] = useState(false);
  const current: PortalPage | null =
    route.kind === "asset" ? backPage : route.kind === "page" ? route.page : null;
  // As in the demo: moving to a different list starts it afresh; returning to
  // the list a detail page came from keeps its search, filters and scroll.
  const enter = (k: PortalPage) => {
    if (k !== current && k !== "bandingkan") resetList(k);
  };

  return (
    <header className="relative z-[3] border-b border-line bg-paper">
      <div
        className={cx(
          shell,
          "grid min-h-[clamp(72px,5.25vw,84px)] grid-cols-[1fr_auto_1fr] items-center max-phablet:min-h-0 max-phablet:grid-cols-[1fr_auto]",
        )}
      >
        <Link
          href={pageHref.peluang}
          onClick={() => enter("peluang")}
          aria-label="Ruang Deal, halaman peluang"
          className="w-[clamp(162px,14.5vw,222px)] self-center justify-self-start max-laptop:w-[142px] max-phablet:w-[147px]"
        >
          <Image src={brand} alt="Ruang Deal" className="block h-auto w-full dark:hidden" priority />
          <Image src={brandNight} alt="Ruang Deal" className="hidden h-auto w-full dark:block" priority />
        </Link>

        <nav
          aria-label="Menu utama"
          className={cx(
            inline,
            "h-full gap-[clamp(26px,3.4vw,62px)] max-laptop:gap-[1.35rem] max-tablet:gap-[1.15rem] max-phablet:col-span-full max-phablet:row-start-2 max-phablet:h-[46px] max-phablet:justify-between max-phablet:gap-0 large:flex-wrap",
            route.kind === "asset" && "max-phablet:hidden",
          )}
        >
          {(Object.keys(pageHref) as PortalPage[]).map((k) => (
            <Link
              key={k}
              href={pageHref[k]}
              onClick={() => enter(k)}
              aria-current={current === k ? "page" : undefined}
              className={cx(
                "relative flex h-full items-center px-[.48rem] text-[clamp(1rem,1.39vw,1.34rem)] tracking-[-.025em] whitespace-nowrap text-sub hover:text-accent max-laptop:p-[.18rem] max-phablet:px-[.3rem] max-phablet:text-[.98rem] max-small:text-[.92rem] max-tiny:text-[.8rem] large:max-phone:text-[.79rem]",
                current === k && "current font-bold text-ink",
              )}
            >
              {pageLabel[k]}
            </Link>
          ))}
        </nav>

        <div
          className={cx(
            inline,
            "gap-[clamp(14px,1.5vw,26px)] justify-self-end max-laptop:gap-[.82rem] max-phablet:col-start-2 max-phablet:row-start-1 max-phablet:h-[60px] max-phablet:gap-4",
          )}
        >
          <button
            type="button"
            className={cx(iconBtn, "text-[1.36rem] max-phablet:w-9 max-phablet:text-[1.17rem]")}
            onClick={toggleTheme}
            aria-label={`Gunakan mode ${dark ? "terang" : "gelap"}`}
            title={`Mode ${dark ? "terang" : "gelap"}`}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <span aria-hidden="true" className="divider-before flex" />
          <button
            type="button"
            className={cx(inline, "group min-h-11")}
            onClick={() => setProfileOpen(true)}
            aria-label="Preferensi tampilan"
          >
            <span className="grid aspect-square w-[clamp(40px,3.1vw,48px)] place-items-center rounded-full bg-[#0b1c3c] text-[.96rem] text-white group-hover:shadow-[0_0_0_4px_var(--hover)] max-phablet:w-[34px] max-phablet:text-[.82rem] dark:bg-[#354f6c]">
              HM
            </span>
            <ChevronDown className="max-tablet:hidden" />
          </button>
        </div>
      </div>
      <PreferencesDialog open={profileOpen} onClose={() => setProfileOpen(false)} />
    </header>
  );
}
