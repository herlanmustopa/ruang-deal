"use client";

import { usePathname } from "next/navigation";
import { usePortal } from "@/lib/portal-store";
import { routeOf } from "@/lib/routes";
import { cx } from "@/lib/ui";

export function Toast() {
  const { toast } = usePortal();
  const onDetail = routeOf(usePathname()).kind === "asset";
  return (
    <div
      role="status"
      aria-live="polite"
      className={cx(
        "pointer-events-none fixed bottom-[2.4rem] left-1/2 z-[5] -translate-x-1/2 rounded-[.68rem] bg-navy px-[1.15rem] py-[.76rem] text-[.94rem] whitespace-nowrap text-contrast shadow-[0_5px_30px_#030d2020] transition-[opacity,translate] duration-150",
        toast ? "translate-y-0 opacity-100" : "translate-y-[.6rem] opacity-0",
        onDetail && "max-phablet:bottom-28",
      )}
    >
      {toast?.message}
    </div>
  );
}
