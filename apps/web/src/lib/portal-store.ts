"use client";

import { useSyncExternalStore } from "react";
import { isDealId } from "./api";
import type { Filters, Sort } from "./catalog";
import { BASE } from "./finance";
import type { DealId, ListPage, PortalPage, ScenarioIndex } from "./types";

/**
 * Client state shared across routes, the same way the single-page demo kept it
 * in module variables. Only `saved` and `pair` are persisted (keys rd-saved and
 * rd-pair, as in the demo). In production these belong to the Go API; the
 * browser keeps only visual preferences.
 */
export interface ListState {
  query: string;
  filters: Filters;
  sort: Sort;
  /** Scroll position to restore when returning from a detail page. */
  scroll: number;
}

export interface PortalState {
  saved: readonly DealId[];
  pair: readonly [DealId, DealId];
  /** Scenario chosen on the comparison page; carried into a detail opened from it. */
  comparisonScenario: ScenarioIndex;
  /** List page a detail page returns to. */
  backPage: PortalPage;
  lists: Record<ListPage, ListState>;
  slide: number;
  toast: { id: number; message: string } | null;
}

const emptyList: ListState = { query: "", filters: {}, sort: { key: "", ascending: true }, scroll: 0 };

const defaults: PortalState = {
  saved: ["setiabudi", "bogor"],
  pair: ["dago", "cikarang"],
  comparisonScenario: BASE,
  backPage: "peluang",
  lists: { peluang: emptyList, tersimpan: emptyList },
  slide: 0,
  toast: null,
};

let state: PortalState = defaults;
let hydrated = false;
const listeners = new Set<() => void>();

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(`rd-${key}`) ?? "null");
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(`rd-${key}`, JSON.stringify(value));
  } catch {
    /* Private mode or storage full: keep state in memory. */
  }
}

const validIds = (v: unknown): DealId[] | null =>
  Array.isArray(v) ? [...new Set(v.filter(isDealId))] : null;

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  const saved = validIds(read("saved"));
  const pair = validIds(read("pair"));
  state = {
    ...state,
    saved: saved ?? defaults.saved,
    pair: pair && pair.length >= 2 ? [pair[0], pair[1]] : defaults.pair,
  };
}

function getSnapshot() {
  hydrate();
  return state;
}

const getServerSnapshot = () => defaults;

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function update(fn: (s: PortalState) => Partial<PortalState>) {
  hydrate();
  const next = { ...state, ...fn(state) };
  if (next.saved !== state.saved) write("saved", next.saved);
  if (next.pair !== state.pair) write("pair", next.pair);
  state = next;
  listeners.forEach((l) => l());
}

export function usePortal(): PortalState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/* Actions */

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export function notify(message: string) {
  clearTimeout(toastTimer);
  update((s) => ({ toast: { id: (s.toast?.id ?? 0) + 1, message } }));
  toastTimer = setTimeout(() => update(() => ({ toast: null })), 2300);
}

export function toggleSaved(id: DealId) {
  const was = getSnapshot().saved.includes(id);
  update((s) => ({ saved: was ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));
  notify(was ? "Dihapus dari tersimpan" : "Aset disimpan");
}

export function setList(page: ListPage, patch: Partial<ListState>) {
  update((s) => ({ lists: { ...s.lists, [page]: { ...s.lists[page], ...patch } } }));
}

/** Header navigation starts a list afresh, as switching pages did in the demo. */
export function resetList(page: ListPage) {
  setList(page, emptyList);
}

export function choosePair(index: 0 | 1, id: DealId, other: DealId) {
  const pair: [DealId, DealId] = index === 0 ? [id, other] : [other, id];
  update(() => ({ pair }));
}
