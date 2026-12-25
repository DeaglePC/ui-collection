import { useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "yuanji-theme";
const listeners = new Set<(t: ThemeMode) => void>();

function readInitial(): ThemeMode {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "light" || attr === "dark") return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return "dark";
}

let currentTheme: ThemeMode = readInitial();

export function getTheme(): ThemeMode {
  return currentTheme;
}

export function setTheme(next: ThemeMode) {
  if (next === currentTheme) return;
  currentTheme = next;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {}
  for (const fn of listeners) fn(next);
}

export function useTheme(): [ThemeMode, (next: ThemeMode) => void] {
  const [theme, setLocal] = useState<ThemeMode>(currentTheme);
  useEffect(() => {
    setLocal(currentTheme);
    listeners.add(setLocal);
    return () => {
      listeners.delete(setLocal);
    };
  }, []);
  return [theme, setTheme];
}
