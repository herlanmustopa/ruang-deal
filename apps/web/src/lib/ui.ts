import { twMerge } from "tailwind-merge";

/** Shared class lists for the demo's recurring controls. */

export const inline = "inline-flex items-center justify-center gap-[.56rem]";

export const btn = `${inline} min-h-11 rounded-[.6rem] border border-line2 bg-paper px-[1.18rem] py-[.65rem] whitespace-nowrap hover:bg-hover`;

export const primary = "border-transparent! bg-navy! text-contrast! hover:bg-accent!";

export const iconBtn = `${inline} size-11 shrink-0 rounded-full hover:bg-hover`;

export const link = "inline-flex text-[.95rem] font-bold text-accent hover:underline";

export const soft = "text-[.9rem] text-muted";

export const note = "mt-[.85rem]! mb-[1.55rem]! text-base text-muted! max-phablet:text-[.92rem]";

export const shell = "mx-auto w-[min(calc(100%-var(--edge)*2),var(--shell))]";

/** Join classes; later utilities override earlier ones (e.g. `cx(btn, "px-6")`). */
export const cx = (...parts: (string | false | null | undefined)[]) => twMerge(parts.filter(Boolean).join(" "));
