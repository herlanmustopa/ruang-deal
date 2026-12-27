"use client";

import { scenarios } from "@/lib/finance";
import type { ScenarioIndex } from "@/lib/types";

export function ScenarioSwitcher({
  value,
  onChange,
}: {
  value: ScenarioIndex;
  onChange: (i: ScenarioIndex) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Skenario proyeksi"
      className="flex items-center gap-[.2rem] rounded-[.77rem] border border-line bg-hover p-[.3rem] max-phablet:w-full large:flex-wrap"
    >
      {scenarios.map((s, i) => (
        <button
          key={s.label}
          type="button"
          aria-pressed={i === value}
          onClick={() => onChange(i as ScenarioIndex)}
          className="min-h-10 rounded-[.5rem] px-4 py-[.6rem] text-[.95rem] font-normal text-sub aria-pressed:bg-navy aria-pressed:text-contrast aria-[pressed=false]:hover:bg-paper max-phablet:flex-1 max-phablet:px-[.2rem] max-phablet:py-[.57rem] max-phablet:text-[.89rem] max-small:text-[.8rem]"
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
