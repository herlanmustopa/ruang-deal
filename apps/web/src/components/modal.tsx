"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cx, iconBtn } from "@/lib/ui";

/** Native <dialog> as a modal: focus trap, Escape and backdrop click close it. */
export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose();
      }}
      className="m-auto max-h-[90dvh] w-[min(92%,488px)] overscroll-contain rounded-[1.15rem] border-0 bg-paper p-[clamp(1.2rem,3.5vw,2.1rem)] text-ink shadow-[0_20px_80px_#07152738]"
    >
      {open && (
        <>
          <div className="mb-[1.2rem] flex items-center justify-between gap-4">
            <h2 id={titleId} className="text-[1.8rem]">
              {title}
            </h2>
            <button type="button" className={cx(iconBtn, "-mr-[.65rem]")} onClick={onClose} aria-label="Tutup">
              <X />
            </button>
          </div>
          {children}
        </>
      )}
    </dialog>
  );
}
