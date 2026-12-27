"use client";

import { Check } from "lucide-react";
import { getDeal, getDeals } from "@/lib/api";
import { money, years } from "@/lib/format";
import { choosePair, usePortal } from "@/lib/portal-store";
import type { DealId } from "@/lib/types";
import { soft } from "@/lib/ui";
import { Modal } from "./modal";
import { Scene } from "./primitives";

/** Choose the deal for column `index`; the other column keeps `other`. */
export function PickDialog({
  open,
  index,
  other,
  markCurrent = false,
  onClose,
  onChosen,
}: {
  open: boolean;
  index: 0 | 1;
  other: DealId;
  /** Tick the deal currently in this column (comparison page only). */
  markCurrent?: boolean;
  onClose: () => void;
  onChosen?: () => void;
}) {
  const { pair } = usePortal();
  return (
    <Modal open={open} title="Pilih aset pembanding" onClose={onClose}>
      <p className={soft}>Bandingkan dengan {getDeal(other)?.name}.</p>
      <div className="mt-[1.1rem]">
        {getDeals()
          .filter((d) => d.id !== other)
          .map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                choosePair(index, d.id, other);
                onClose();
                onChosen?.();
              }}
              className="flex w-full items-center justify-start gap-[.85rem] border-t border-line py-[.87rem] text-left text-base leading-[1.35] hover:bg-hover [&>svg]:ml-auto"
            >
              <Scene id={d.id} className="aspect-[1.45] w-[76px] shrink-0 rounded-[.5rem]" />
              <span>
                {d.name}
                <small className="mt-[.2rem] block text-[.88rem] font-normal text-muted">
                  {money(d.capital)} · {years(d)}
                </small>
              </span>
              {markCurrent && d.id === pair[index] && <Check />}
            </button>
          ))}
      </div>
    </Modal>
  );
}
