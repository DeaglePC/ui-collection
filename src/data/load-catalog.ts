import type { CompactCatalog } from "./types";

/** HTTP mode: lazily fetch the compact full catalog without blocking initial paint. */
export function fetchFullCompactCatalog(): Promise<CompactCatalog | null> {
  return fetch("./catalog.json")
    .then((res) => res.ok ? res.json() as Promise<CompactCatalog> : null);
}

export const isBundledFull = false;
export const bundledFullCatalog: CompactCatalog | null = null;
