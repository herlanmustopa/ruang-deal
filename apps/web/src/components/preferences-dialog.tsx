"use client";

import { toggleSize, toggleTheme, usePreferences } from "@/lib/preferences";
import { soft } from "@/lib/ui";
import { Modal } from "./modal";

function Switch({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  return (
    <div className="my-4 flex items-center justify-between gap-4 border-t border-line py-[.84rem]">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        onClick={onToggle}
        className="switch inline-flex h-[30px] w-[50px] items-center justify-start rounded-[30px] bg-line2 p-[.24rem] aria-checked:justify-end aria-checked:bg-[#096bdd]"
      />
    </div>
  );
}

export function PreferencesDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dark, large } = usePreferences();
  return (
    <Modal open={open} title="Preferensi tampilan" onClose={onClose}>
      <p className={soft}>Profil investor · HM</p>
      <Switch label="Mode gelap" checked={dark} onToggle={toggleTheme} />
      <Switch label="Teks lebih besar" checked={large} onToggle={toggleSize} />
      <p className={soft}>
        Preferensi dan aset tersimpan berlaku di peramban ini. Semua informasi dalam prototipe adalah simulasi.
      </p>
    </Modal>
  );
}
