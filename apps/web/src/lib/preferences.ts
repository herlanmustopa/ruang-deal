"use client";

import { useSyncExternalStore } from "react";

/**
 * Visual preferences on <html>, set before first paint by the inline script in
 * the root layout (keys rd-theme and rd-size, as in the demo).
 */
export interface Preferences {
  dark: boolean;
  large: boolean;
}

const server: Preferences = { dark: false, large: false };
let cached: Preferences = server;

function getSnapshot(): Preferences {
  const root = document.documentElement;
  const dark = root.dataset.theme === "dark";
  const large = root.classList.contains("large");
  if (dark !== cached.dark || large !== cached.large) cached = { dark, large };
  return cached;
}

function subscribe(fn: () => void) {
  const observer = new MutationObserver(fn);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  return () => observer.disconnect();
}

export function usePreferences(): Preferences {
  return useSyncExternalStore(subscribe, getSnapshot, () => server);
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

export function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  store("rd-theme", root.dataset.theme);
}

export function toggleSize() {
  const large = document.documentElement.classList.toggle("large");
  store("rd-size", large ? "large" : "normal");
}

/** Runs in <head> before hydration to avoid a flash of the wrong theme. */
export const preferenceScript =
  "try{if(localStorage.getItem('rd-theme')==='dark')document.documentElement.dataset.theme='dark';if(localStorage.getItem('rd-size')==='large')document.documentElement.classList.add('large')}catch{}";
