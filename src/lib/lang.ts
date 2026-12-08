import { useSyncExternalStore } from "react";

export type Lang = "hi" | "en";
const KEY = "ks_lang";
const listeners = new Set<() => void>();

const read = (): Lang => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "hi" || saved === "en") return saved;
  } catch { /* storage unavailable */ }
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("hi") ? "hi" : "en";
};

let current: Lang = read();

export const setLang = (next: Lang) => {
  current = next;
  try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
  document.documentElement.lang = next;
  listeners.forEach((l) => l());
};

/** The single language control for the whole app (header toggle). */
export const useLang = (): Lang =>
  useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => current,
    () => "en",
  );
