"use client";

import { Bookmark } from "lucide-react";
import { toggleSaved, usePortal } from "@/lib/portal-store";
import type { Deal } from "@/lib/types";
import { cx, iconBtn } from "@/lib/ui";

export function BookmarkButton({ deal, overlay = false }: { deal: Deal; overlay?: boolean }) {
  const marked = usePortal().saved.includes(deal.id);
  const label = `${marked ? "Hapus dari tersimpan" : "Simpan"} — ${deal.name}`;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleSaved(deal.id);
      }}
      aria-pressed={marked}
      aria-label={label}
      title={label}
      className={cx(
        iconBtn,
        "text-[1.25rem]",
        marked ? "text-navy [&_svg]:fill-current" : "text-sub",
        overlay &&
          "absolute top-5 right-[1.6rem] z-[1] size-[clamp(44px,3.18vw,50px)] bg-[#071221a3] text-white! backdrop-blur-[8px] hover:bg-[#08182bc9] max-laptop:right-[1.28rem] max-phablet:top-[.82rem] max-phablet:right-[.86rem] max-phablet:size-[42px] max-phablet:text-[1.12rem]",
      )}
    >
      <Bookmark />
    </button>
  );
}
